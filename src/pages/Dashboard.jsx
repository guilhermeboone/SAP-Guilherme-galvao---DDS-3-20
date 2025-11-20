
import React, {useEffect, useState} from 'react'
import { getProdutos, getMov } from '../utils/api'

function Stat({title, value, icon}){
  return <div className="stat"><div className="stat-title">{title}</div><div className="stat-value">{value}</div></div>
}

export default function Dashboard(){
  const [produtos,setProdutos]=useState([])
  const [mov, setMov]=useState([])
  useEffect(()=>{ async function load(){ setProdutos(await getProdutos()); setMov(await getMov()) } load() },[])

  const low = produtos.filter(p=>p.estoque_atual < p.estoque_minimo)
  return (
    <div className="dashboard-grid">
      <div className="stats-row">
        <Stat title="Total de Produtos" value={produtos.length || 0} />
        <Stat title="Produtos em Estoque" value={produtos.reduce((s,p)=>s+p.estoque_atual,0) || 0} />
        <Stat title="Alertas Ativos" value={low.length} />
        <Stat title="Valor Total" value={"R$ " + (produtos.reduce((s,p)=>s+(p.preco||0)*p.estoque_atual,0) || 45320).toLocaleString()} />
      </div>

      <div className="cards-row">
        <div className="card large">
          <h4>Alertas de Estoque Mínimo</h4>
          {low.length===0 && <p>Nenhum produto crítico</p>}
          {low.map(p=>(
            <div className="alert-item" key={p.id_produto}>
              <div className="alert-title">{p.nome}</div>
              <div className="alert-sub">Atual: {p.estoque_atual} / Mínimo: {p.estoque_minimo}</div>
              <span className="badge danger">Crítico</span>
            </div>
          ))}
        </div>
        <div className="card large">
          <h4>Movimentações Recentes</h4>
          {mov.slice(0,5).map(m=>(
            <div className="mov-item" key={m.id_mov}>
              <div>{m.tipo==='entrada' ? '⬇' : '⬆'} Produto {m.id_produto}</div>
              <div className="muted">Usuário {m.id_usuario} às {new Date(m.data_hora).toLocaleTimeString()}</div>
              <div className={m.tipo==='entrada'?'mov-qty in':'mov-qty out'}>{m.tipo==='entrada'? '+' : '-'}{m.quantidade}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
