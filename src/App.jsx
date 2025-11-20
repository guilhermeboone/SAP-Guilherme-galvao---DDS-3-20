
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Produtos from './pages/Produtos'
import Movimentacoes from './pages/Movimentacoes'
import Historico from './pages/Historico'
import Alertas from './pages/Alertas'
import { getAuth } from './utils/auth'

function Private({children}){
  return getAuth() ? children : <Navigate to='/login' replace />
}

export default function App(){
  return (
    <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/" element={<Private><Layout><Dashboard/></Layout></Private>} />
      <Route path="/produtos" element={<Private><Layout><Produtos/></Layout></Private>} />
      <Route path="/movimentacoes" element={<Private><Layout><Movimentacoes/></Layout></Private>} />
      <Route path="/historico" element={<Private><Layout><Historico/></Layout></Private>} />
      <Route path="/alertas" element={<Private><Layout><Alertas/></Layout></Private>} />
    </Routes>
  )
}
