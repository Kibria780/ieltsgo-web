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
    const ic = p => `<svg viewBox="0 0 24 24">${p}</svg>`;
    const items = [
      ['dashboard.html', ic('<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z"/>') + 'Dashboard'],
      ['practice.html', ic('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>') + 'Practice'],
      ['mock.html', ic('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>') + 'Mock Test'],
      ['speaking.html', ic('<path d="M12 3v3M5 10a7 7 0 0 1 14 0v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/><circle cx="9.5" cy="14" r="1.3"/><circle cx="14.5" cy="14" r="1.3"/>') + 'AI Tutor — Maria'],
      ['materials.html', ic('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>') + 'Study Materials'],
      ['progress.html', ic('<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>') + 'Progress'],
    ];
    return `<aside class="side"><a class="brand" href="./index.html"><img src="./logo.png" alt="">IELTS <span>Go</span></a>
      <nav>${items.map(([h, l]) => `<a href="./${h}" class="${h === active ? 'on' : ''}">${l}</a>`).join('')}</nav>
      <button class="logout" onclick="localStorage.removeItem('ieltsgo_session');localStorage.removeItem('ieltsgo_user');location.href='./login.html'">Log out</button></aside>`;
  },
};
