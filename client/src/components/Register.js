import React, {useState} from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
export default function Register(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [msg,setMsg]=useState(''); const nav = useNavigate();
  const submit = async (e)=>{ e.preventDefault(); try{
    await api.post('/api/auth/register',{name,email,password});
    setMsg('Registered. Please login.'); nav('/login');
  }catch(err){ setMsg(err.response?.data?.message || err.message); } }
  return (
    <div className="card">
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" />
        <button type="submit">Register</button>
      </form>
      <div style={{marginTop:10}}>{msg}</div>
    </div>
  )
}
