import React from 'react';

export default function ReportModal({data, onClose}) {
  if(!data) return null;
  const { bc, contacts } = data;

  return (
    <div className="modal-backdrop-custom" onClick={onClose}>
      <div className="modal-custom" onClick={(e)=>e.stopPropagation()}>
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h5 className="mb-0">Broadcast Report</h5>
            <div className="small-muted">{bc.name}</div>
          </div>
          <button className="btn btn-outline-secondary btn-sm" onClick={onClose}>Close</button>
        </div>

        <div className="row mt-3 g-3">
          <div className="col-3 card-stat">
            <div>
              <div className="small-muted">Sent</div>
              <h4>{bc.stats?.sent || 0}</h4>
            </div>
          </div>
          <div className="col-3 card-stat">
            <div>
              <div className="small-muted">Delivered</div>
              <h4>{bc.stats?.delivered || 0}</h4>
            </div>
          </div>
          <div className="col-3 card-stat">
            <div>
              <div className="small-muted">Read</div>
              <h4>{bc.stats?.read || 0}</h4>
            </div>
          </div>
          <div className="col-3 card-stat">
            <div>
              <div className="small-muted">Failed</div>
              <h4>{bc.stats?.failed || 0}</h4>
            </div>
          </div>
        </div>

        <hr />

        <div style={{maxHeight:300, overflow:'auto'}}>
          <table className="table table-sm">
            <thead>
              <tr><th>#</th><th>Name</th><th>Phone</th><th>Status</th></tr>
            </thead>
            <tbody>
              {contacts && contacts.length ? contacts.map((c,i)=>(
                <tr key={i}>
                  <td>{i+1}</td>
                  <td>{c.name}</td>
                  <td>{c.phone || c.email || '-'}</td>
                  <td>{c.status || '-'}</td>
                </tr>
              )) : <tr><td colSpan="4">No contact details</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
