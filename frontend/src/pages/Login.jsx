import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
export default function Login(){
  const [email,setEmail]=useState('admin@demo.com'); const [password,setPassword]=useState('admin123');
  const nav = useNavigate();
  async function submit(e){ e.preventDefault(); try {
    const res = await api.post('/auth/login',{ email, password });
    localStorage.setItem('token', res.data.token);
    alert('Logged in');
    nav('/employees');
  } catch (err){ alert('Login failed'); }
  }
  return <div className="card">
    <h2>Login</h2>
    <form onSubmit={submit}>
      <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" />
      <input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" />
      <button className="btn btn-primary">Login</button>
    </form>
  </div>;
}
