import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar(){
  return (
    <nav className="nav flex-column p-3">
      <NavLink to="/broadcasts" className="nav-link">Broadcasts</NavLink>
      <NavLink to="/templates" className="nav-link">Templates</NavLink>
      <NavLink to="/contacts" className="nav-link">Contacts</NavLink>
      <hr />
      <div className="small-muted">Utilities</div>
      <a className="nav-link" href="#!">Settings</a>
    </nav>
  );
}
