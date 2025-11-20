
export function saveAuth(user){ localStorage.setItem('saep_user', JSON.stringify(user)); }
export function getAuth(){ const r=localStorage.getItem('saep_user'); return r?JSON.parse(r):null; }
export function clearAuth(){ localStorage.removeItem('saep_user'); }
