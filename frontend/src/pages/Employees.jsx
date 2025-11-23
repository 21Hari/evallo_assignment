import React, { useEffect, useState } from 'react';
import api from '../services/api';
export default function Employees(){
  const [employees,setEmployees]=useState([]);
  const [first,setFirst]=useState(''); const [last,setLast]=useState(''); const [email,setEmail]=useState('');
  async function load(){ try { const res = await api.get('/employees'); setEmployees(res.data); } catch(e){ alert('Load failed'); } }
  useEffect(()=>{ load(); },[]);
  async function add(e){ e.preventDefault(); try { await api.post('/employees',{ first_name:first, last_name:last, email }); setFirst(''); setLast(''); setEmail(''); load(); } catch(e){ alert('Add failed'); } }
  async function remove(id){ if(!confirm('Delete?')) return; await api.delete('/employees/'+id); load(); }
  return <div>
    <h2>Employees</h2>
    <form onSubmit={add} className="card">
      <input className="input" value={first} onChange={e=>setFirst(e.target.value)} placeholder="First name" />
      <input className="input" value={last} onChange={e=>setLast(e.target.value)} placeholder="Last name" />
      <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
      <button className="btn btn-primary">Add Employee</button>
    </form>
    <div>
      {employees.map(emp=>(
        <div key={emp.id} className="card">
          <strong>{emp.first_name} {emp.last_name}</strong><div>{emp.email}</div>
          <div>Teams: {emp.Teams ? emp.Teams.map(t=>t.name).join(', ') : '—'}</div>
          <button className="btn" onClick={()=>remove(emp.id)}>Delete</button>
        </div>
      ))}
    </div>
  </div>;
}
