
import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../utils/api'
import { saveAuth } from '../utils/auth'

export default function Login(){
  const [email,setEmail]=useState('admin@empresa.com')
  const [senha,setSenha]=useState('admin123')
  const [err,setErr]=useState(null)
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    setErr(null)
    const users = await login(email,senha)
    if (users && users.length>0){
      saveAuth(users[0])
      nav('/')
    } else {
      setErr('Usuário ou senha inválidos')
      setTimeout(()=>nav('/login'),2000)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Entrar</h2>
        <form onSubmit={submit}>
          <label>Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} required />
          <label>Senha</label>
          <input type="password" value={senha} onChange={e=>setSenha(e.target.value)} required />
          <div className="actions"><button type="submit" className="btn-primary">Entrar</button></div>
          {err && <div className="error">{err}</div>}
        </form>
      </div>
    </div>
  )
}
