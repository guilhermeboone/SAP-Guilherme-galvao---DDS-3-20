
import React, {useEffect, useState} from 'react'
import { getMov } from '../utils/api'

export default function Historico(){
  const [movs,setMovs]=useState([])
  useEffect(()=>{ async function l(){ setMovs(await getMov()) } l() },[])
  return (
    <div className="card">
      <h3>Histórico</h3>
      <table className="table">
        <thead><tr><th>ID</th><th>Produto</th><th>Tipo</th><th>Qtde</th><th>Usuário</th><th>Data</th></tr></thead>
        <tbody>
          {movs.map(m=>(
            <tr key={m.id_mov}><td>{m.id_mov}</td><td>{m.id_produto}</td><td>{m.tipo}</td><td>{m.quantidade}</td><td>{m.id_usuario}</td><td>{new Date(m.data_hora).toLocaleString()}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
