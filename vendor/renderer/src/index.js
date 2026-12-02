// The page's entry: mounts the cards from the data the build script wrote into the page.
import { mount } from './page.js';

function announce(type, detail) {
  try {
    window.dispatchEvent(new CustomEvent(type, { detail: detail || {} }));
  } catch {}
}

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
      announce('zhijian:stage-failed', { reason: 'mount' });
      return;
    }
    window.__GC_STAGE = stage;
    const root = document.querySelector('.gc');
    const failed = !!(root && root.hasAttribute('data-failed'));
    const reason = root ? (root.getAttribute('data-failed') || 'engine') : 'engine';
    const pending = window.__GC_PENDING_UPDATE;
    if (pending) {
      window.__GC_PENDING_UPDATE = null;
      stage.updateCard?.(pending);
    }
    // 制作台直接用本页的舞台，没有 iframe 可发消息；用事件把「首帧就绪」告诉它。
    window.dispatchEvent(new CustomEvent(failed ? 'zhijian:stage-failed' : 'zhijian:stage-ready', {
      detail: { fallback: failed, reason },
    }));
  } catch (err) {
    // 任何未预料的异常都要给制作台一个明确的失败信号，
    // 否则首屏只能等到超时。
    console.error(err);
    const root = document.querySelector('.gc');
    if (root) root.dataset.failed = '';
    notifyParentPreview('failed');
    announce('zhijian:stage-failed', { reason: 'exception' });
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
else run();
