import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import RegisterOrg from './pages/RegisterOrg';
import Employees from './pages/Employees';
import Teams from './pages/Teams';
import './styles.css';

function App(){ return (
  <BrowserRouter>
    <div className="app">
      <header>
        <h1>HRMS</h1>
        <nav><Link to="/">Login</Link> | <Link to="/register">Register Org</Link> | <Link to="/employees">Employees</Link> | <Link to="/teams">Teams</Link></nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Login/>} />
          <Route path="/register" element={<RegisterOrg/>} />
          <Route path="/employees" element={<Employees/>} />
          <Route path="/teams" element={<Teams/>} />
        </Routes>
      </main>
    </div>
  </BrowserRouter>
);}
createRoot(document.getElementById('root')).render(<App />);
