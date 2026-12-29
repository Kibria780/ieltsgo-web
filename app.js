// IELTS Go shared app helpers (new platform).
window.IG = {
  token: () => localStorage.getItem('ieltsgo_session'),
  user: () => { try { return JSON.parse(localStorage.getItem('ieltsgo_user')); } catch { return null; } },
  api: () => (window.IELTSGO_CONFIG || {}).API_BASE || '',
  async call(path, opts = {}) {
    const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
    const t = this.token();
    if (t) headers.Authorization = 'Bearer ' + t;
    const r = await fetch(this.api() + path, { ...opts, headers });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.error || ('HTTP ' + r.status));
    return data;
  },
  requireLogin() {
    if (!this.token()) { location.href = './login.html'; return false; }
    return true;
  },
  nav(active) {
    const items = [
      ['dashboard.html', '🏠 Dashboard'], ['practice.html', '📝 Practice'],
      ['mock.html', '🎯 Mock Test'], ['speaking.html', '🎙️ Maria — Live Speaking'],
      ['materials.html', '📚 Study Materials'], ['progress.html', '📈 Progress'],
    ];
    return `<aside class="side"><a class="brand" href="./index.html"><img src="./logo.png" alt="">IELTS <span>Go</span></a>
      <nav>${items.map(([h, l]) => `<a href="./${h}" class="${h === active ? 'on' : ''}">${l}</a>`).join('')}</nav>
      <button class="logout" onclick="localStorage.removeItem('ieltsgo_session');localStorage.removeItem('ieltsgo_user');location.href='./login.html'">Log out</button></aside>`;
  },
};
