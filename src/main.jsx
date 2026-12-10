import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Portfolio from './portfolio.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Portfolio />
  </StrictMode>,
)

// Tell the preloader in index.html that the app has painted at least once.
// The double rAF lets React commit and the first frame land before we ask the
// loading screen to fade out.
if (typeof window !== 'undefined' && window.__preloader) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => window.__preloader?.mount())
  })
}
