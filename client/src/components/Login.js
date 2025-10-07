import React, {useState} from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [msg,setMsg]=useState(''); const nav = useNavigate();
  const submit = async (e)=>{ e.preventDefault(); try{
    const r = await api.post('/api/auth/login',{email,password});
    localStorage.setItem('token', r.data.token); setMsg('Login successful'); nav('/dashboard');
  }catch(err){ setMsg(err.response?.data?.message || err.message); } }
  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" />
        <button type="submit">Login</button>
      </form>
      <div style={{marginTop:10}}>{msg}</div>
    </div>
  )
}
