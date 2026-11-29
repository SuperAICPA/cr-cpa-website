import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const rootElement = document.getElementById('root');

// Pages are built ahead of time (scripts/prerender.mjs), so search engines and AI tools can read
// the text without running JavaScript. The app still renders itself in the browser and replaces
// that HTML; this flag only tells it the page is already on screen, so it doesn't fade in again.
window.__DK_PRERENDERED__ = rootElement.hasChildNodes();

// ?lang=ko visitors: the built HTML is in English, so it stays hidden (see public/index.html)
// until the Korean version has rendered.
function Boot() {
  useEffect(() => { document.documentElement.classList.remove('lang-pending'); }, []);
  return <App />;
}

createRoot(rootElement).render(<React.StrictMode><Boot /></React.StrictMode>);

reportWebVitals();
