import React, {useEffect, useState} from 'react';
import api from '../api';
export default function Dashboard(){
  const [user, setUser] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [msg,setMsg]=useState('');
  useEffect(()=>{
    api.get('/api/profile/me').then(r=> setUser(r.data.user)).catch(e=> setMsg('Not logged in'));
  },[]);
  const runAnalyze = async ()=>{
    try{
      const fetch = await api.get('/api/profile/fetch');
      const r = await api.post('/api/ai/analyze', fetch.data);
      setAnalysis(r.data);
    }catch(err){ setMsg('AI analyze error: '+ (err.response?.data?.error || err.message)); }
  }
  const logout = ()=>{ localStorage.removeItem('token'); window.location='/'; }
  return (
    <div className="card">
      <h2>Dashboard</h2>
      {user ? <div><p>Welcome, {user.name}</p><button onClick={logout}>Logout</button></div> : <div>{msg}</div>}
      <div style={{marginTop:12}}>
        <button onClick={runAnalyze}>Run AI Suggestion</button>
        {analysis && <pre style={{background:'#071124',padding:10,marginTop:10}}>{JSON.stringify(analysis,null,2)}</pre>}
      </div>
    </div>
  )
}
