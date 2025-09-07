import React from 'react';

export default function BroadcastRow({b, onViewReport}) {
  return (
    <tr>
      <td>{b.name}</td>
      <td>{b.type || 'Broadcast'}</td>
      <td>{b.template?.name || b.template?.title || '-'}</td>
      <td>{Array.isArray(b.contacts) ? b.contacts.length : (b.contactsCount || 0)}</td>
      <td>{b.status || '-'}</td>
      <td className="table-row-actions">
        <button className="btn btn-sm btn-outline-primary" onClick={()=>onViewReport(b._id)}>Report</button>
      </td>
    </tr>
  );
}
