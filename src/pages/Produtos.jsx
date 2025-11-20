
import React, {useEffect, useState} from 'react'
import { getProdutos, createProduto, updateProduto, deleteProduto, createMov } from '../utils/api'
import { getAuth } from '../utils/auth'

export default function Produtos(){
  const [produtos,setProdutos] = useState([])
  const [form, setForm] = useState({nome:'',categoria:'',unidade:'un',peso:0,tamanho:'',material:'',estoque_atual:0,estoque_minimo:0,preco:0})
  const [editing, setEditing] = useState(null)
  const user = getAuth()

  useEffect(()=>{ load() },[])
  async function load(){ setProdutos(await getProdutos()) }

  function onChange(e){ setForm({...form,[e.target.name]: e.target.value}) }
  async function save(e){
    e.preventDefault()
    if (editing){ await updateProduto(editing, {...form, estoque_atual:Number(form.estoque_atual)}); setEditing(null) }
    else { const c = await createProduto({...form, estoque_atual:Number(form.estoque_atual)}); if (c && c.id_produto && Number(form.estoque_atual)>0) await createMov({id_produto:c.id_produto,tipo:'entrada',quantidade:Number(form.estoque_atual),id_usuario:user?user.id_usuario:null,data_hora:new Date().toISOString()}) }
    setForm({nome:'',categoria:'',unidade:'un',peso:0,tamanho:'',material:'',estoque_atual:0,estoque_minimo:0,preco:0})
    await load()
  }
  function edit(p){ setEditing(p.id_produto); setForm(p) }
  async function remove(id){ if (!confirm('Excluir?')) return; await deleteProduto(id); await load() }

  return (
    <div className="card">
      <h3>Produtos</h3>
      <form className="prod-form" onSubmit={save}>
        <input name="nome" placeholder="Nome" value={form.nome} onChange={onChange} required />
        <input name="categoria" placeholder="Categoria" value={form.categoria} onChange={onChange} />
        <input name="preco" placeholder="Preço" value={form.preco} onChange={onChange} />
        <input name="estoque_atual" placeholder="Estoque" value={form.estoque_atual} onChange={onChange} />
        <input name="estoque_minimo" placeholder="Estoque Mínimo" value={form.estoque_minimo} onChange={onChange} />
        <input name="material" placeholder="Material" value={form.material} onChange={onChange} />
        <div className="form-actions"><button type="submit" className="btn-primary">{editing?'Salvar':'Criar'}</button></div>
      </form>
      <table className="table">
        <thead><tr><th>Nome</th><th>Estoque</th><th>Min</th><th>Preço</th><th>Ações</th></tr></thead>
        <tbody>
          {produtos.map(p=>(
            <tr key={p.id_produto} className={p.estoque_atual < p.estoque_minimo ? 'low':''}>
              <td>{p.nome}</td><td>{p.estoque_atual}</td><td>{p.estoque_minimo}</td><td>{p.preco}</td>
              <td><button onClick={()=>edit(p)}>Editar</button> <button onClick={()=>remove(p.id_produto)}>Excluir</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
