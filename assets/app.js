/* 共用小工具：資料只存在目前瀏覽器（localStorage），不會上傳到任何伺服器 */
const Store = {
  get(key, fallback) {
    try { const v = localStorage.getItem('demo:' + key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('demo:' + key, JSON.stringify(value)); } catch (e) { /* 瀏覽器不允許儲存時略過 */ }
  }
};
function $(sel, root) { return (root || document).querySelector(sel); }
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
