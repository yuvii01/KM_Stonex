export function getBackendUrl() {
  const configured = import.meta.env.VITE_BACKEND_URL;
  if (configured && String(configured).trim()) {
    return String(configured).trim().replace(/\/+$/, '');
  }
  return 'http://localhost:5000';
}
