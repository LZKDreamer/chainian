// The page's entry: mounts the cards from the data the build script wrote into the page.
import { mount } from './page.js';

function notifyParentPreview(status) {
  if (window.parent === window) return;
  try {
    window.parent.postMessage({
      type: 'zhijian:preview-status',
      status,
      previewId: window.__MAKER_PREVIEW_ID || '',
    }, '*');
  } catch {}
}

async function run() {
  try {
    const node = document.getElementById('card-data');
    if (!node) throw new Error('card-data is missing');
    const data = JSON.parse(node.textContent);
    const stage = await mount(document.querySelector('.gc'), data);
    if (!stage) {
      notifyParentPreview('failed');
      return;
    }
    window.__GC_STAGE = stage;
    const pending = window.__GC_PENDING_UPDATE;
    if (pending) {
      window.__GC_PENDING_UPDATE = null;
      stage.updateCard?.(pending);
    }
  } catch (err) {
    // 任何未预料的异常都要给制作台一个明确的「降级」信号，
    // 否则父页面只能等到超时才亮静态封面。
    console.error(err);
    const root = document.querySelector('.gc');
    if (root) root.dataset.failed = '';
    notifyParentPreview('failed');
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
else run();
