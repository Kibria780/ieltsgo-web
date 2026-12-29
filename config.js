// IELTS Go (new platform) — frontend config.
// API_BASE: new backend on Vercel (separate from legacy ieltsgo-proxy).
// GOOGLE_CLIENT_ID: from Google Cloud Console (OAuth Web client).
//   Authorized JavaScript origin must include https://kibria780.github.io
window.IELTSGO_CONFIG = {
  API_BASE: 'https://ieltsgo-api.vercel.app',
  GOOGLE_CLIENT_ID: '', // <-- Hasan: Google Cloud থেকে Client ID বসাতে হবে
};
