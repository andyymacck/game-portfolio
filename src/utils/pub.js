// Helper to reference files in /public using Vite's deployment base
export const pub = (relPath = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = String(relPath).replace(/^\/+/, '');
  return `${base}/${clean}`;
};

export default pub;
