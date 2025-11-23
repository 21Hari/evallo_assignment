import React, { useEffect, useState } from 'react';
import api from '../services/api';
export default function Teams(){
  const [teams,setTeams]=useState([]);
  const [name,setName]=useState(''); const [desc,setDesc]=useState('');
  const [employees,setEmployees]=useState([]); const [selEmp,setSelEmp]=useState('');
  useEffect(()=>{ load(); loadEmps(); },[]);
  async function load(){ const res = await api.get('/teams'); setTeams(res.data); }
  async function loadEmps(){ const res = await api.get('/employees'); setEmployees(res.data); }
  async function add(e){ e.preventDefault(); await api.post('/teams',{ name, description:desc }); setName(''); setDesc(''); load(); }
  async function assign(teamId){ if(!selEmp) return alert('Select employee'); await api.post('/teams/'+teamId+'/assign',{ employeeId: selEmp }); load(); }
  return <div>
    <h2>Teams</h2>
    <form onSubmit={add} className="card">
      <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Team name" />
      <input className="input" value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description" />
      <button className="btn btn-primary">Create Team</button>
    </form>
    <div className="card">
      <h4>Assign employee to team</h4>
      <select className="input" value={selEmp} onChange={e=>setSelEmp(e.target.value)}>
        <option value="">-- select employee --</option>
        {employees.map(emp=> <option key={emp.id} value={emp.id}>{emp.first_name} {emp.last_name}</option>)}
      </select>
    </div>
    <div>
      {teams.map(team=>(
        <div className="card" key={team.id}>
          <strong>{team.name}</strong>
          <div>{team.description}</div>
          <div>Employees: {team.Employees ? team.Employees.map(e=>e.first_name+' '+(e.last_name||'')).join(', ') : '—'}</div>
          <button className="btn" onClick={()=>assign(team.id)}>Assign selected employee</button>
        </div>
      ))}
    </div>
  </div>;
}
