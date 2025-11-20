
const API = 'http://localhost:3001';

export async function login(email, senha){
  const res = await fetch(`${API}/usuarios?email=${encodeURIComponent(email)}&senha=${encodeURIComponent(senha)}`);
  return res.json();
}

export async function getProdutos(){ return (await fetch(`${API}/produtos?_sort=nome`)).json(); }
export async function createProduto(p){ return (await fetch(`${API}/produtos`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)})).json(); }
export async function updateProduto(id,p){ return (await fetch(`${API}/produtos/${id}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)})).json(); }
export async function patchProduto(id,patch){ return (await fetch(`${API}/produtos/${id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(patch)})).json(); }
export async function deleteProduto(id){ return (await fetch(`${API}/produtos/${id}`,{method:'DELETE'})).json(); }

export async function getMov(){ return (await fetch(`${API}/movimentacoes?_sort=data_hora&_order=desc`)).json(); }
export async function createMov(m){ return (await fetch(`${API}/movimentacoes`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(m)})).json(); }
