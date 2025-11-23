import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
export default function RegisterOrg(){
  const [orgName,setOrgName]=useState('My Org'); const [adminName,setAdminName]=useState('Admin'); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const nav = useNavigate();
  async function submit(e){ e.preventDefault(); try {
    const res = await api.post('/auth/register',{ orgName, adminName, email, password });
    localStorage.setItem('token', res.data.token);
    alert('Registered');
    nav('/employees');
  } catch (err){ alert('Register failed'); }
  }
  return <div className="card">
    <h2>Register Organisation</h2>
    <form onSubmit={submit}>
      <input className="input" value={orgName} onChange={e=>setOrgName(e.target.value)} placeholder="Organisation name" />
      <input className="input" value={adminName} onChange={e=>setAdminName(e.target.value)} placeholder="Admin name" />
      <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" />
      <input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" />
      <button className="btn btn-primary">Create</button>
    </form>
  </div>;
}
