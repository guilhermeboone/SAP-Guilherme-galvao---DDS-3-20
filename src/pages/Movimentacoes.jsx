
import React, {useEffect, useState} from 'react'
import { getProdutos, createMov, patchProduto, getMov } from '../utils/api'
import { getAuth } from '../utils/auth'

export default function Movimentacoes(){
  const [produtos,setProdutos]=useState([])
  const [form,setForm]=useState({id_produto:'',tipo:'entrada',quantidade:0,observacao:''})
  const [movs,setMovs]=useState([])
  const user = getAuth()

  useEffect(()=>{ async function load(){ setProdutos(await getProdutos()); setMovs(await getMov()) } load() },[])

  function onChange(e){ setForm({...form,[e.target.name]: e.target.value}) }
  async function save(e){
    e.preventDefault()
    const prod = produtos.find(p=>p.id_produto===Number(form.id_produto))
    if (!prod){ alert('Produto inválido'); return }
    if (form.tipo==='saida' && Number(form.quantidade)>Number(prod.estoque_atual)){ alert('Quantidade maior que estoque disponível'); return }
    const novo = form.tipo==='entrada' ? Number(prod.estoque_atual)+Number(form.quantidade) : Number(prod.estoque_atual)-Number(form.quantidade)
    await createMov({id_produto:Number(form.id_produto),tipo:form.tipo,quantidade:Number(form.quantidade),id_usuario:user?user.id_usuario:null,data_hora:new Date().toISOString(),observacao:form.observacao})
    await patchProduto(prod.id_produto,{estoque_atual:novo})
    setForm({id_produto:'',tipo:'entrada',quantidade:0,observacao:''})
    setMovs(await getMov()); setProdutos(await getProdutos())
  }

  return (
    <div className="card">
      <h3>Movimentações</h3>
      <form className="mov-form" onSubmit={save}>
        <select name="id_produto" value={form.id_produto} onChange={onChange} required>
          <option value="">-- escolha --</option>
          {produtos.map(p=> <option key={p.id_produto} value={p.id_produto}>{p.nome} (Estoque: {p.estoque_atual})</option>)}
        </select>
        <select name="tipo" value={form.tipo} onChange={onChange}>
          <option value="entrada">Entrada</option>
          <option value="saida">Saída</option>
        </select>
        <input name="quantidade" value={form.quantidade} onChange={onChange} required />
        <input name="observacao" value={form.observacao} onChange={onChange} placeholder="Observação" />
        <div className="form-actions"><button type="submit" className="btn-primary">Registrar</button></div>
      </form>

      <h4>Últimas movimentações</h4>
      <div className="mov-list">
        {movs.map(m=>(
          <div className="mov-row" key={m.id_mov}>
            <div className="mov-left">{m.tipo==='entrada'?'⬇':'⬆'} Produto {m.id_produto}</div>
            <div className="mov-right"><span className="muted">Usuário {m.id_usuario}</span> <strong className={m.tipo==='entrada'?'in':'out'}>{m.tipo==='entrada'? '+' : '-'}{m.quantidade}</strong></div>
          </div>
        ))}
      </div>
    </div>
  )
}
