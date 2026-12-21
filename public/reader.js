// Use the published post as the single source for both direct URLs and the reader.
(() => {
  const reader = document.createElement("dialog");
  reader.className = "reader";
  reader.setAttribute("aria-label", "Blog post");
  reader.innerHTML = `
    <header class="reader-bar">
      <span class="reader-brand">Carl<span> Joshua</span> Coloma / Blog</span>
      <button type="button" class="reader-copy" aria-live="polite">Copy link</button>
      <a class="reader-open" target="_blank" rel="noopener noreferrer" aria-label="Open article in new tab" title="Open article in new tab">New tab</a>
      <button type="button" aria-label="Close post" autofocus>×</button>
      <span class="reader-progress" aria-hidden="true"></span>
    </header>
    <article tabindex="0" aria-label="Article"></article>
  `;
  document.body.append(reader);
  const article = reader.querySelector("article");
  const close = reader.querySelector("[autofocus]");
  const copy = reader.querySelector(".reader-copy");
  const standalone = reader.querySelector(".reader-open");
  const progress = reader.querySelector(".reader-progress");
  let copyTimer;
  let canonical;
  let pending;

  function updateProgress() {
    const distance = article.scrollHeight - article.clientHeight;
    const fraction = distance > 0 ? Math.min(1, Math.max(0, article.scrollTop / distance)) : 0;
    progress.style.transform = `scaleX(${fraction})`;
  }
  article.addEventListener("scroll", updateProgress);
  article.addEventListener("load", updateProgress, true);
  new ResizeObserver(updateProgress).observe(article);
  document.fonts.ready.then(updateProgress);

  function resetCopy() {
    clearTimeout(copyTimer);
    copy.textContent = "Copy link";
  }
  copy.addEventListener("click", async () => {
    const request = pending;
    let feedback;
    try {
      await navigator.clipboard.writeText(canonical);
      feedback = "Copied!";
    } catch {
      feedback = "Copy failed";
    }
    if (request !== pending || !reader.open) return;
    clearTimeout(copyTimer);
    copy.textContent = feedback;
    copyTimer = setTimeout(resetCopy, 2200);
  });

  close.addEventListener("click", () => reader.close());
  reader.addEventListener("click", event => {
    if (event.target === reader) reader.close();
  });
  reader.addEventListener("close", () => {
    pending?.abort();
    resetCopy();
    article.replaceChildren();
  });

  async function readPost(url) {
    pending?.abort();
    const request = new AbortController();
    pending = request;
    resetCopy();
    standalone.href = url;
    canonical = url;
    copy.disabled = true;
    progress.style.transform = "scaleX(0)";
    article.textContent = "Loading post…";
    article.setAttribute("aria-busy", "true");
    reader.setAttribute("aria-label", "Blog post");
    if (!reader.open) reader.showModal();
    close.focus();
    article.scrollTop = 0;

    try {
      const response = await fetch(url, { signal: request.signal });
      if (!response.ok) throw new Error("Post unavailable");
      const html = await response.text();
      if (request.signal.aborted) return;
      const page = new DOMParser().parseFromString(html, "text/html");
      const title = page.querySelector(".post-head h1");
      const meta = page.querySelector(".post-head .meta");
      const body = page.querySelector(".post-body .prose");
      if (!title || !meta || !body) throw new Error("Incomplete post");

      canonical = page.querySelector('link[rel="canonical"]')?.href || url;
      copy.disabled = false;

      // The reader toolbar already identifies the author.
      const date = meta.querySelector(".meta-date");
      if (date) meta.replaceChildren(date, " · ", meta.lastElementChild);
      meta.className = "reader-date";
      reader.setAttribute("aria-label", title.textContent);
      article.replaceChildren(title, meta, ...body.children);
      const share = page.querySelector(".post-share");
      if (share) {
        const links = document.createElement("div");
        links.className = "reader-share";
        links.append("Share", ...share.querySelectorAll("a"));
        for (const link of links.querySelectorAll("a")) link.removeAttribute("class");
        article.append(links);
      }
      const nav = page.querySelector(".post-nav");
      if (nav) {
        nav.className = "reader-nav";
        article.append(nav);
      }
    } catch {
      if (request.signal.aborted) return;
      const fallback = document.createElement("a");
      fallback.href = url;
      fallback.dataset.standalone = "";
      fallback.textContent = "Open the full article";
      article.replaceChildren("Couldn’t load this post. ", fallback);
    } finally {
      if (!request.signal.aborted) {
        article.removeAttribute("aria-busy");
        updateProgress();
      }
    }
  }

  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest('a[href]:not([data-standalone]):not([download])');
    if (!link || link.target === "_blank" || link.origin !== location.origin) return;
    if (!/^\/blog\/[a-z0-9-]+\.html$/.test(link.pathname)) return;
    event.preventDefault();
    readPost(link.href);
  });
})();
