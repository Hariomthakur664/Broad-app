import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Broadcasts from './pages/Broadcasts';
import Templates from './pages/Templates';
import Contacts from './pages/Contacts';
import './App.css';


export default function App(){
  return (
    <BrowserRouter>
      <div className="d-flex">
        <aside className="sidebar" style={{width:260}}>
          <div className="brand">
            <h4 className="mb-0">BroadsApp</h4>
            <div className="small-muted">Admin dashboard</div>
          </div>
          <Sidebar />
        </aside>
        <main className="flex-grow-1 p-4">
          <Routes>
            <Route path="/" element={<Navigate to="/broadcasts" replace />} />
            <Route path="/broadcasts" element={<Broadcasts />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="*" element={<div>Page not found</div>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
