
import React, {useEffect, useState} from 'react'
import { getProdutos } from '../utils/api'

export default function Alertas(){
  const [produtos,setProdutos]=useState([])
  useEffect(()=>{ async function l(){ setProdutos(await getProdutos()) } l() },[])
  const low = produtos.filter(p=>p.estoque_atual < p.estoque_minimo)
  return (
    <div className="card">
      <h3>Alertas</h3>
      {low.length===0 && <p>Sem alertas</p>}
      {low.map(p=>(
        <div className="alert-row" key={p.id_produto}>
          <div>{p.nome}</div>
          <div className="muted">Atual: {p.estoque_atual} / Mín: {p.estoque_minimo}</div>
        </div>
      ))}
    </div>
  )
}
