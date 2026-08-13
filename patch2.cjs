const fs = require('fs');

let content = fs.readFileSync('src/App.jsx', 'utf8');

const newComponents = `
function InlineEditable({ value, onSave, placeholder = '—' }) {
  const [isEditing, setIsEditing] = useState(false);
  const [val, setVal] = useState(value);

  useEffect(() => { setVal(value); }, [value]);

  const handleSave = () => {
    setIsEditing(false);
    if (val !== value) onSave(val);
  };

  if (isEditing) {
    return (
      <input
        autoFocus
        value={val || ''}
        onChange={e => setVal(e.target.value)}
        onBlur={handleSave}
        onKeyDown={e => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') { setIsEditing(false); setVal(value); } }}
        className="inline-edit-input"
        onClick={e => e.stopPropagation()}
      />
    );
  }

  return (
    <span className="inline-editable" onClick={e => { e.stopPropagation(); setIsEditing(true); }}>
      {value || placeholder}
    </span>
  );
}

function SubContactsPanel({ lead, onAddContact, onUpdateContact }) {
  const [showAdd, setShowAdd] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', email: '', position: '', status: 'Not Contacted', priority: 'Medium' });

  const handleSaveNew = async () => {
    if (!newContact.name) return;
    await onAddContact(lead.id, newContact);
    setShowAdd(false);
    setNewContact({ name: '', email: '', position: '', status: 'Not Contacted', priority: 'Medium' });
  };

  return (
    <div className="sub-contacts-panel">
      <div className="sub-contacts-header">
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--cyan)' }}>REFERRED CONTACTS</div>
      </div>
      {lead.contacts && lead.contacts.length > 0 && (
        <table className="sub-contacts-table">
          <thead>
            <tr>
              <th>Name</th><th>Position</th><th>Email</th><th>Status</th><th>Priority</th>
            </tr>
          </thead>
          <tbody>
            {lead.contacts.map(c => (
              <tr key={c.id}>
                <td style={{ fontWeight: 500, color: '#fff' }}><InlineEditable value={c.name} onSave={val => onUpdateContact(c.id, { name: val })} /></td>
                <td><InlineEditable value={c.position} onSave={val => onUpdateContact(c.id, { position: val })} /></td>
                <td><InlineEditable value={c.email} onSave={val => onUpdateContact(c.id, { email: val })} /></td>
                <td>
                  <select value={c.status} onChange={e => onUpdateContact(c.id, { status: e.target.value })} className="sub-select">
                    <option>Not Contacted</option><option>Contacted</option><option>Replied</option><option>Interested</option><option>Meeting</option><option>Closed</option>
                  </select>
                </td>
                <td>
                  <select value={c.priority} onChange={e => onUpdateContact(c.id, { priority: e.target.value })} className="sub-select">
                    <option>High</option><option>Medium</option><option>Low</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      
      {showAdd ? (
        <div className="add-contact-form">
          <input placeholder="Name" value={newContact.name} onChange={e => setNewContact({...newContact, name: e.target.value})} autoFocus />
          <input placeholder="Position" value={newContact.position} onChange={e => setNewContact({...newContact, position: e.target.value})} />
          <input placeholder="Email" value={newContact.email} onChange={e => setNewContact({...newContact, email: e.target.value})} />
          <select value={newContact.status} onChange={e => setNewContact({...newContact, status: e.target.value})}>
            <option>Not Contacted</option><option>Contacted</option><option>Replied</option>
          </select>
          <button onClick={handleSaveNew} className="btn-save-contact">Save</button>
          <button onClick={() => setShowAdd(false)} className="btn-cancel-contact"><X size={14}/></button>
        </div>
      ) : (
        <button className="btn-add-contact" onClick={() => setShowAdd(true)}>+ Add Contact</button>
      )}
    </div>
  );
}

`;

content = content.replace("/* ═══════════════════════════════════════════════════════════\r\n   NOTE MODAL", newComponents + "/* ═══════════════════════════════════════════════════════════\r\n   NOTE MODAL");
content = content.replace("/* ═══════════════════════════════════════════════════════════\n   NOTE MODAL", newComponents + "/* ═══════════════════════════════════════════════════════════\n   NOTE MODAL");

const leadsTableRegex = /function LeadsTable.*?return\s+\(\s*<>\s*<table className="leads-table">.*?<\/table>\s*<\/>\s*\);\s*}/s;
const newLeadsTable = `function LeadsTable({ leads, loading, onLeadClick, onDeleteLead, onNoteClick, onUpdateWorkspace, onAddContact, onUpdateContact }) {
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (id, e) => {
    if(e) e.stopPropagation();
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  if (loading) return <div className="empty-state">Loading leads...</div>;
  if (leads.length === 0) return <div className="empty-state">No leads found for this campaign yet.</div>;
  return (
    <>
      <table className="leads-table">
        <thead>
          <tr>
            <th style={{ width: 40, padding: '12px 16px' }}></th>
            <th>Name</th><th>Company</th><th>Email</th>
            <th>Status</th><th style={{ width: 140 }}>Reply Type</th><th>Sender</th><th>Last Sent</th><th className="col-sticky" style={{ textAlign: 'center', minWidth: 100 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead, i) => {
            const lastSentAt = lead.follow_up_3_sent_at || lead.follow_up_2_sent_at || lead.follow_up_1_sent_at || lead.cold_email_sent_at || lead.sent_at;
            const hasMsgs = !!(lead.cold_email_body || lead.message || lead.follow_up_1_body || lead.follow_up_2_body || lead.follow_up_3_body);
            const hasContacts = lead.contacts && lead.contacts.length > 0;
            const isExpanded = expanded[lead.id];
            
            return (
              <React.Fragment key={lead.id}>
                <tr onClick={() => onLeadClick && onLeadClick(lead)} style={{ cursor: 'pointer' }} className={isExpanded ? 'row-expanded' : ''}>
                  <td style={{ textAlign: 'center', padding: '14px 16px' }}>
                    <button 
                      className={\`expand-arrow \${!hasContacts && lead.reply_type !== 'Contact Changed' ? 'disabled' : ''}\`}
                      onClick={(e) => toggleExpand(lead.id, e)}
                      disabled={!hasContacts && lead.reply_type !== 'Contact Changed'}
                    >
                      {isExpanded ? '▼' : '▶'}
                    </button>
                  </td>
                  <td className="lead-name">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <InlineEditable value={lead.display_name} onSave={(val) => onUpdateWorkspace(lead.id, { display_name: val })} placeholder={lead.first_name || '—'} />
                          {hasContacts && <span className="contacts-badge">👥 {lead.contacts.length}</span>}
                          {lead.manual_note && (
                            <div className="note-tooltip-wrapper" onClick={(e) => { e.stopPropagation(); onNoteClick && onNoteClick(lead); }}>
                              <Paperclip size={12} color={lead.note_color === 'red' ? '#ef4444' : lead.note_color === 'green' ? '#10b981' : lead.note_color === 'blue' ? '#3b82f6' : 'var(--text-3)'} />
                              <div className="note-tooltip">{lead.manual_note.length > 40 ? lead.manual_note.substring(0, 40) + '...' : lead.manual_note}</div>
                            </div>
                          )}
                        </div>
                        {lead.job_title && <div style={{ fontSize: 10, color: 'var(--text-3)' }}>{lead.job_title}</div>}
                      </div>
                    </div>
                  </td>
                  <td>
                    <InlineEditable value={lead.display_company} onSave={(val) => onUpdateWorkspace(lead.id, { display_company: val })} placeholder={lead.company_name || lead.company || '—'} />
                  </td>
                  <td className="lead-email">
                    <InlineEditable value={lead.display_email} onSave={(val) => onUpdateWorkspace(lead.id, { display_email: val })} placeholder={lead.email || '—'} />
                  </td>
                  <td><StatusBadge status={lead.status} /></td>
                  <td>
                    <select 
                      className="reply-type-select" 
                      value={lead.reply_type}
                      onChange={(e) => {
                        onUpdateWorkspace(lead.id, { reply_type: e.target.value });
                        if(e.target.value === 'Contact Changed') setExpanded(prev => ({ ...prev, [lead.id]: true }));
                      }}
                      onClick={e => e.stopPropagation()}
                    >
                      <option value="Standard">Standard</option>
                      <option value="Contact Changed">Contact Changed</option>
                      <option value="Out of Office">Out of Office</option>
                      <option value="Not Interested">Not Interested</option>
                    </select>
                  </td>
                  <td><span style={{ fontSize: 11, color: 'var(--text-2)' }}>{lead.sender || lead.cold_email_sender || '—'}</span></td>
                  <td style={{ fontSize: 11, color: 'var(--text-3)' }}>
                    {lastSentAt ? new Date(lastSentAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—'}
                  </td>
                  <td className="col-sticky" style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                      <button
                        className={\`msg-btn \${hasMsgs ? 'msg-btn--has' : 'msg-btn--empty'}\`}
                        onClick={e => { e.stopPropagation(); onLeadClick && onLeadClick(lead); }}
                        title="View lead intelligence"
                      >
                        <Mail size={13} />
                      </button>
                      <button
                        className={\`msg-btn \${lead.manual_note ? 'msg-btn--has' : 'msg-btn--empty'}\`}
                        onClick={e => { e.stopPropagation(); onNoteClick && onNoteClick(lead); }}
                        title="Add/Edit Note"
                      >
                        <Paperclip size={13} color={lead.note_color === 'red' ? '#ef4444' : lead.note_color === 'green' ? '#10b981' : lead.note_color === 'blue' ? '#3b82f6' : 'currentColor'} />
                      </button>
                      <button
                        className="msg-btn msg-btn--empty"
                        onClick={e => { e.stopPropagation(); onDeleteLead && onDeleteLead(lead.id, e); }}
                        title="Delete Lead"
                        style={{ color: '#ef4444' }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
                {isExpanded && (
                  <tr className="sub-row-container">
                    <td colSpan="9" style={{ padding: 0, background: 'rgba(0,0,0,0.2)' }}>
                      <SubContactsPanel lead={lead} onAddContact={onAddContact} onUpdateContact={onUpdateContact} />
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </>
  );
}`;

content = content.replace(leadsTableRegex, newLeadsTable);

const fetchOld = `.select('*, campaigns(*)', { count: 'exact' })`;
const fetchNew = `.select('*, campaigns(*), lead_workspace(*), lead_contacts(*)', { count: 'exact' })`;
content = content.replace(fetchOld, fetchNew);

const mergeOld = `          setLeads(data || []);`;
const mergeNew = `          const mergedLeads = (data || []).map(lead => {
            const ws = lead.lead_workspace && lead.lead_workspace.length > 0 ? lead.lead_workspace[0] : null;
            return {
              ...lead,
              display_name: ws?.display_name || null,
              display_email: ws?.display_email || null,
              display_company: ws?.display_company || null,
              reply_type: ws?.reply_type || 'Standard',
              manual_note: ws?.manual_note || lead.manual_note,
              note_color: ws?.note_color || lead.note_color,
              contacts: lead.lead_contacts || []
            };
          });
          setLeads(mergedLeads);`;
content = content.replace(mergeOld, mergeNew);

const appStatesOld = `  const handleSaveNote = async (leadId, note, color) => {
    try {
      await supabase.from('leads').update({ manual_note: note, note_color: color }).eq('id', leadId);
      setLeads(prev => prev.map(l => l.id === leadId ? { ...l, manual_note: note, note_color: color } : l));
      setNoteModalLead(null);
    } catch(err) { console.error('Save note error', err); }
  };`;

const appStatesNew = `  const handleSaveNote = async (leadId, note, color) => {
    try {
      await supabase.from('lead_workspace').upsert({ lead_id: leadId, manual_note: note, note_color: color }, { onConflict: 'lead_id' });
      setLeads(prev => prev.map(l => l.id === leadId ? { ...l, manual_note: note, note_color: color } : l));
      setNoteModalLead(null);
    } catch(err) { console.error('Save note error', err); }
  };

  const handleUpdateWorkspace = async (leadId, updates) => {
    try {
      await supabase.from('lead_workspace').upsert({ lead_id: leadId, ...updates }, { onConflict: 'lead_id' });
      setLeads(prev => prev.map(l => l.id === leadId ? { ...l, ...updates } : l));
    } catch(err) { console.error('Workspace update error', err); }
  };

  const handleAddContact = async (leadId, contact) => {
    try {
      const { data, error } = await supabase.from('lead_contacts').insert({ lead_id: leadId, ...contact }).select();
      if (data && data[0]) {
        setLeads(prev => prev.map(l => l.id === leadId ? { ...l, contacts: [...l.contacts, data[0]] } : l));
      }
    } catch(err) { console.error('Add contact error', err); }
  };

  const handleUpdateContact = async (contactId, updates) => {
    try {
      await supabase.from('lead_contacts').update(updates).eq('id', contactId);
      setLeads(prev => prev.map(l => ({
        ...l,
        contacts: l.contacts.map(c => c.id === contactId ? { ...c, ...updates } : c)
      })));
    } catch(err) { console.error('Update contact error', err); }
  };`;

content = content.replace(appStatesOld, appStatesNew);

content = content.replace(
  "onNoteClick={setNoteModalLead} />;",
  "onNoteClick={setNoteModalLead} onUpdateWorkspace={handleUpdateWorkspace} onAddContact={handleAddContact} onUpdateContact={handleUpdateContact} />;"
);
content = content.replace(
  "onNoteClick={setNoteModalLead} />;",
  "onNoteClick={setNoteModalLead} onUpdateWorkspace={handleUpdateWorkspace} onAddContact={handleAddContact} onUpdateContact={handleUpdateContact} />;"
);

content = content.replace(
  "function DashboardPage({ stats, leads, loading, campaign, campaigns, selectedCampaignId, onCampaignChange, onRefresh, refreshing, onLeadClick, onDeleteLead, onNoteClick }) {",
  "function DashboardPage({ stats, leads, loading, campaign, campaigns, selectedCampaignId, onCampaignChange, onRefresh, refreshing, onLeadClick, onDeleteLead, onNoteClick, onUpdateWorkspace, onAddContact, onUpdateContact }) {"
);
content = content.replace(
  "<LeadsTable leads={leads.slice(0, 20)} loading={loading} onLeadClick={onLeadClick} onDeleteLead={onDeleteLead} onNoteClick={onNoteClick} />",
  "<LeadsTable leads={leads.slice(0, 20)} loading={loading} onLeadClick={onLeadClick} onDeleteLead={onDeleteLead} onNoteClick={onNoteClick} onUpdateWorkspace={onUpdateWorkspace} onAddContact={onAddContact} onUpdateContact={onUpdateContact} />"
);

content = content.replace(
  "function LeadsPage({ leads, loading, campaign, onLeadClick, onDeleteLead, onNoteClick }) {",
  "function LeadsPage({ leads, loading, campaign, onLeadClick, onDeleteLead, onNoteClick, onUpdateWorkspace, onAddContact, onUpdateContact }) {"
);
content = content.replace(
  "<LeadsTable leads={filtered} loading={loading} onLeadClick={onLeadClick} onDeleteLead={onDeleteLead} onNoteClick={onNoteClick} />",
  "<LeadsTable leads={filtered} loading={loading} onLeadClick={onLeadClick} onDeleteLead={onDeleteLead} onNoteClick={onNoteClick} onUpdateWorkspace={onUpdateWorkspace} onAddContact={onAddContact} onUpdateContact={onUpdateContact} />"
);

fs.writeFileSync('src/App.jsx', content, 'utf8');
console.log("App.jsx updated!");
