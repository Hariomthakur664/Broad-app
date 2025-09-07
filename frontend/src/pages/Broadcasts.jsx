import React, {useEffect, useState, useRef} from 'react';
import { getBroadcasts, createBroadcast, getBroadcastReport } from '../api/broadcasts';
// import { getTemplates } from '../api/templates';   // ❌ not needed now
import { getContacts } from '../api/contacts';
import BroadcastRow from '../components/BroadcastRow';
import ReportModal from '../components/ReportModal';
import { io } from 'socket.io-client';

export default function Broadcasts(){
  const [broadcasts, setBroadcasts] = useState([]);
  // const [templates, setTemplates] = useState([]);  // ❌ not used now
  const [contacts, setContacts] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ name:'', templateId:'', contactIds: []});
  const [reportData, setReportData] = useState(null);
  const socketRef = useRef(null);

  useEffect(()=>{ loadAll(); }, []);

  useEffect(()=>{
    const base = process.env.REACT_APP_API_URL || '';
    socketRef.current = io(base, { autoConnect: true });
    socketRef.current.on('broadcast-progress', (data)=>{
      setBroadcasts(prev => prev.map(b => 
        b._id === data.broadcastId 
          ? {...b, stats:{...b.stats, sent:data.sent, failed:data.failed}} 
          : b
      ));
    });
    return ()=> socketRef.current?.disconnect();
  }, []);

  async function loadAll(){
    try {
      const [bcs, cnts] = await Promise.all([ getBroadcasts(), getContacts() ]);
      setBroadcasts(bcs);
      setContacts(cnts);
    } catch (err) {
      console.error(err);
      alert('Failed to load data');
    }
  }

  async function handleCreate(e){
    e.preventDefault();
    if(!form.name || !form.templateId) return alert('Name and template required');
    try {
      const payload = {
        name: form.name,
        templateId: form.templateId,
        contactIds: form.contactIds
      };
      const res = await createBroadcast(payload);
      setShowCreate(false);
      setForm({ name:'', templateId:'', contactIds:[] });
      setBroadcasts(prev => [res, ...prev]);
    } catch (err) {
      console.error(err);
      alert('Failed to create broadcast');
    }
  }

  function toggleContact(id){
    setForm(f => {
      const exists = f.contactIds.includes(id);
      return { ...f, contactIds: exists ? f.contactIds.filter(x=>x!==id) : [...f.contactIds, id] };
    });
  }

  async function viewReport(id){
    try {
      const data = await getBroadcastReport(id);
      setReportData(data);
    } catch (err) {
      console.error(err);
      alert('Failed to load report');
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h3>Broadcasts</h3>
          <div className="small-muted">Create and monitor message broadcasts</div>
        </div>
        <div>
          <button className="btn btn-primary" onClick={()=>setShowCreate(true)}>+ New Broadcast</button>
        </div>
      </div>

      <div className="card p-3 mb-4">
        <table className="table table-hover mb-0">
          <thead><tr><th>Name</th><th>Type</th><th>Template</th><th>Contacts</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {broadcasts && broadcasts.length ? broadcasts.map(b => (
              <BroadcastRow key={b._id} b={b} onViewReport={viewReport} />
            )) : <tr><td colSpan="6">No broadcasts yet</td></tr>}
          </tbody>
        </table>
      </div>

      {/* Create Modal */}
      {showCreate && (
        <div className="modal-backdrop-custom" onClick={()=>setShowCreate(false)}>
          <div className="modal-custom" onClick={(e)=>e.stopPropagation()}>
            <div className="d-flex justify-content-between">
              <h5>New Broadcast</h5>
              <button className="btn btn-sm btn-outline-secondary" onClick={()=>setShowCreate(false)}>Close</button>
            </div>
            <form className="mt-3" onSubmit={handleCreate}>
              <div className="mb-2">
                <label className="form-label">Name</label>
                <input className="form-control" value={form.name} onChange={e=>setForm(f=>({...f, name:e.target.value}))} />
              </div>

              <div className="mb-2">
                <label className="form-label">Template</label>
                <select 
                  className="form-select" 
                  value={form.templateId} 
                  onChange={e=>setForm(f=>({...f, templateId:e.target.value}))}
                >
                  <option value="">-- choose a template --</option>
                  <option value="64f12a3b9f1c2a001234abcd">Welcome Email</option>
                  <option value="64f12a3b9f1c2a001234abce">Newsletter Layout</option>
                  <option value="64f12a3b9f1c2a001234abcf">Promotion Banner</option>
                  <option value="64f12a3b9f1c2a001234abd0">Event Invitation</option>
                  <option value="64f12a3b9f1c2a001234abd1">Custom Template</option>
                </select>
              </div>

              <div className="mb-2">
                <label className="form-label">Select Contacts ({form.contactIds.length})</label>
                <div style={{maxHeight:180, overflow:'auto', border:'1px solid #e9ecef', padding:8, borderRadius:6}}>
                  {contacts.map(c=>(
                    <div key={c._id} className="form-check">
                      <input 
                        className="form-check-input" 
                        type="checkbox" 
                        id={`c-${c._id}`} 
                        checked={form.contactIds.includes(c._id)} 
                        onChange={()=>toggleContact(c._id)} 
                      />
                      <label className="form-check-label" htmlFor={`c-${c._id}`}>
                        {c.name} <span className="small-muted">({c.phone || c.email})</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2 mt-3">
                <button type="button" className="btn btn-outline-secondary" onClick={()=>setShowCreate(false)}>Cancel</button>
                <button className="btn btn-primary" type="submit">Send / Schedule</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {reportData && <ReportModal data={reportData} onClose={()=>setReportData(null)} />}
    </div>
  );
}
