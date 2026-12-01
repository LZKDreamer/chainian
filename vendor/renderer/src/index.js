// The page's entry: mounts the cards from the data the build script wrote into the page.
import { mount } from './page.js';

async function run() {
  const data = JSON.parse(document.getElementById('card-data').textContent);
  const stage = await mount(document.querySelector('.gc'), data);
  if (!stage) return;
  window.__GC_STAGE = stage;
  const pending = window.__GC_PENDING_UPDATE;
  if (pending) {
    window.__GC_PENDING_UPDATE = null;
    stage.updateCard?.(pending);
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
else run();
