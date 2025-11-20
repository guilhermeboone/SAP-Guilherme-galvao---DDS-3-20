
import React from 'react'
import { NavLink } from 'react-router-dom'
import { clearAuth, getAuth } from '../utils/auth'

export default function Sidebar(){
  const user = getAuth();
  return (
    <aside className="sidebar">
      <div className="brand">Estoque</div>
      <nav className="nav">
        <NavLink to="/" end className={({isActive})=> isActive?'active':''}>Painel</NavLink>
        <NavLink to="/produtos" className={({isActive})=> isActive?'active':''}>Produtos</NavLink>
        <NavLink to="/movimentacoes" className={({isActive})=> isActive?'active':''}>Movimentações</NavLink>
        <NavLink to="/historico" className={({isActive})=> isActive?'active':''}>Histórico</NavLink>
        <NavLink to="/alertas" className={({isActive})=> isActive?'active':''}>Alertas</NavLink>
      </nav>
      <div className="sidebar-footer">
        <div className="user">Logado como<br/><strong>{user?user.nome:'-'}</strong></div>
        <button className="btn-logout" onClick={()=>{clearAuth(); window.location='/login';}}>Sair</button>
      </div>
    </aside>
  )
}
