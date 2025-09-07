import React, {useEffect, useState} from 'react';
import { getContacts, createContact, updateContact, deleteContact } from '../api/contacts';

export default function Contacts(){
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name:'', email:'', phone:'', company:'', notes:'' });
  const [editing, setEditing] = useState(null);
  const [csvText, setCsvText] = useState('');

  useEffect(()=>{ load(); }, []);

  async function load(){
    try {
      const res = await getContacts();
      setContacts(res);
    } catch (err) {
      console.error(err);
      alert('Failed to load contacts');
    }
  }

  async function handleSave(e){
    e.preventDefault();
    try {
      if(editing){
        const updated = await updateContact(editing._id, form);
        setContacts(prev => prev.map(c => c._id === updated._id ? updated : c));
        setEditing(null);
      } else {
        const created = await createContact(form);
        setContacts(prev => [created, ...prev]);
      }
      setForm({ name:'', email:'', phone:'', company:'', notes:'' });
    } catch (err) {
      console.error(err);
      alert('Save failed');
    }
  }

  function handleEdit(c){
    setEditing(c);
    setForm({ name: c.name||'', email:c.email||'', phone:c.phone||'', company:c.company||'', notes:c.notes||'' });
  }

  async function handleDelete(id){
    if(!window.confirm('Delete contact?')) return;
    try {
      await deleteContact(id);
      setContacts(prev => prev.filter(x => x._id !== id));
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  }

  // Simple CSV parse on client side (expects header: name,email,phone,company,notes)
  async function handleImportCsv(e){
    const file = e.target.files[0];
    if(!file) return;
    const text = await file.text();
    setCsvText(text.slice(0, 5000)); // preview
    const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l);
    const header = lines.shift();
    const cols = header.split(',').map(s=>s.trim().toLowerCase());
    const created = [];
    for(const line of lines){
      const values = line.split(',').map(s=>s.trim());
      const obj = {};
      cols.forEach((c,i)=> obj[c] = values[i] || '');
      try {
        const res = await createContact({
          name: obj.name || `${obj.firstName||''} ${obj.lastName||''}`.trim() || 'Unknown',
          email: obj.email || '',
          phone: obj.phone || '',
          company: obj.company || '',
          notes: obj.notes || ''
        });
        created.push(res);
      } catch (err) {
        console.warn('skip', err);
      }
    }
    if(created.length) setContacts(prev => [...created, ...prev]);
    alert(`Imported ${created.length} contacts`);
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h3>Contacts</h3>
          <div className="small-muted">Manage your contact list</div>
        </div>
        <div>
          <label className="btn btn-outline-secondary mb-0">
            Import CSV
            <input type="file" accept=".csv,text/csv" onChange={handleImportCsv} style={{display:'none'}} />
          </label>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-md-4">
          <div className="card p-3">
            <h6>{editing ? 'Edit Contact' : 'New Contact'}</h6>
            <form onSubmit={handleSave}>
              <div className="mb-2">
                <input className="form-control" placeholder="Name" value={form.name} onChange={e=>setForm(f=>({...f, name:e.target.value}))} required />
              </div>
              <div className="mb-2">
                <input className="form-control" placeholder="Email" value={form.email} onChange={e=>setForm(f=>({...f, email:e.target.value}))} />
              </div>
              <div className="mb-2">
                <input className="form-control" placeholder="Phone" value={form.phone} onChange={e=>setForm(f=>({...f, phone:e.target.value}))} />
              </div>
              <div className="mb-2">
                <input className="form-control" placeholder="Company" value={form.company} onChange={e=>setForm(f=>({...f, company:e.target.value}))} />
              </div>
              <div className="mb-2">
                <textarea rows="3" className="form-control" placeholder="Notes" value={form.notes} onChange={e=>setForm(f=>({...f, notes:e.target.value}))}></textarea>
              </div>

              <div className="d-flex justify-content-end gap-2">
                {editing && <button type="button" className="btn btn-outline-secondary" onClick={()=>{ setEditing(null); setForm({ name:'', email:'', phone:'', company:'', notes:'' }); }}>Cancel</button>}
                <button className="btn btn-primary" type="submit">{editing ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>

        <div className="col-md-8">
          <div className="card p-3">
            <table className="table table-hover mb-0">
              <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Company</th><th>Action</th></tr></thead>
              <tbody>
                {contacts.length ? contacts.map(c => (
                  <tr key={c._id}>
                    <td>{c.name}</td>
                    <td>{c.email || '-'}</td>
                    <td>{c.phone || '-'}</td>
                    <td>{c.company || '-'}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary" onClick={()=>handleEdit(c)}>Edit</button>
                      <button className="btn btn-sm btn-outline-danger ms-2" onClick={()=>handleDelete(c._id)}>Delete</button>
                    </td>
                  </tr>
                )) : <tr><td colSpan="5">No contacts yet</td></tr>}
              </tbody>
            </table>
          </div>
          {csvText && (
            <div className="card mt-3 p-3">
              <h6>CSV preview</h6>
              <pre style={{maxHeight:200, overflow:'auto'}}>{csvText}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
