import React, {useEffect, useState} from 'react';
import { getTemplates, createTemplate, updateTemplate, deleteTemplate } from '../api/templates';

export default function Templates(){
  const [templates, setTemplates] = useState([]);
  const [form, setForm] = useState({ title:'', category:'email', content:'' });
  const [editing, setEditing] = useState(null);

  useEffect(()=>{ load(); }, []);

  async function load(){
    try {
      const res = await getTemplates();
      setTemplates(res);
    } catch (err) {
      console.error(err);
      alert('Failed to load templates');
    }
  }

  async function handleCreate(e){
    e.preventDefault();
    try {
      if(editing){
        const updated = await updateTemplate(editing._id, form);
        setTemplates(prev => prev.map(t => t._id === updated._id ? updated : t));
        setEditing(null);
      } else {
        const created = await createTemplate(form);
        setTemplates(prev => [created, ...prev]);
      }
      setForm({ title:'', category:'email', content:'' });
    } catch (err) {
      console.error(err);
      alert('Save failed');
    }
  }

  function handleEdit(t){
    setEditing(t);
    setForm({ title: t.title || t.name || '', category: t.category || 'email', content: t.content || t.body || '' });
  }

  async function handleDelete(id){
    if(!window.confirm('Delete template?')) return;
    try {
      await deleteTemplate(id);
      setTemplates(prev => prev.filter(p => p._id !== id));
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h3>Templates</h3>
          <div className="small-muted">Create templates for broadcasts & reports</div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-5">
          <div className="card p-3 mb-3">
            <h6>{editing ? 'Edit Template' : 'New Template'}</h6>
            <form onSubmit={handleCreate}>
              <div className="mb-2">
                <input className="form-control" placeholder="Title" value={form.title} onChange={e=>setForm(f=>({...f, title:e.target.value}))} required />
              </div>
              <div className="mb-2">
                <select className="form-select" value={form.category} onChange={e=>setForm(f=>({...f, category:e.target.value}))}>
                  <option value="email">Email</option>
                  <option value="report">Report</option>
                  <option value="dashboard">Dashboard</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="mb-2">
                <textarea rows="6" className="form-control" placeholder="Content (HTML or text)" value={form.content} onChange={e=>setForm(f=>({...f, content:e.target.value}))} required></textarea>
              </div>
              <div className="d-flex justify-content-end gap-2">
                {editing && <button type="button" className="btn btn-outline-secondary" onClick={()=>{ setEditing(null); setForm({ title:'', category:'email', content:'' }); }}>Cancel</button>}
                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>

        <div className="col-md-7">
          <div className="card p-3">
            <table className="table table-sm mb-0">
              <thead><tr><th>Title</th><th>Category</th><th>Created</th><th>Action</th></tr></thead>
              <tbody>
                {templates.length ? templates.map(t=>(
                  <tr key={t._id}>
                    <td>{t.title || t.name}</td>
                    <td>{t.category}</td>
                    <td>{new Date(t.createdAt || t.updatedAt || Date.now()).toLocaleString()}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary" onClick={()=>handleEdit(t)}>Edit</button>
                      <button className="btn btn-sm btn-outline-danger ms-2" onClick={()=>handleDelete(t._id)}>Delete</button>
                    </td>
                  </tr>
                )) : <tr><td colSpan="4">No templates yet</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
