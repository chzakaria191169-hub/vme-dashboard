const fs = require('fs');

let content = fs.readFileSync('src/App.jsx', 'utf8');

// 1. Imports
content = content.replace(
  "CheckCircle2, Circle, Terminal\r\n} from 'lucide-react';",
  "CheckCircle2, Circle, Terminal, Trash2, Paperclip\r\n} from 'lucide-react';"
).replace(
  "CheckCircle2, Circle, Terminal\n} from 'lucide-react';",
  "CheckCircle2, Circle, Terminal, Trash2, Paperclip\n} from 'lucide-react';"
);

// 2. NoteModal component before App
const noteModalCode = 
/* ═══════════════════════════════════════════════════════════
   NOTE MODAL
   ═══════════════════════════════════════════════════════════ */
function NoteModal({ lead, onClose, onSave }) {
  const [note, setNote] = useState(lead?.manual_note || '');
  const [color, setColor] = useState(lead?.note_color || 'blue');
  const [saving, setSaving] = useState(false);

  if (!lead) return null;

  const handleSave = async () => {
    setSaving(true);
    await onSave(lead.id, note, color);
    setSaving(false);
  };

  const getHex = (c) => c === 'red' ? '#ef4444' : c === 'green' ? '#10b981' : '#3b82f6';

  return (
    <div className="modal-backdrop" onClick={onClose} style={{ zIndex: 99999 }}>
      <motion.div className="intel-panel" onClick={e => e.stopPropagation()} initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} style={{ maxWidth: 420, height: 'auto', position: 'relative', margin: 'auto', top: '15vh', padding: 24, borderRadius: 16 }}>
        <button className="intel-close" onClick={onClose}><X size={16} /></button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div className="intel-avatar" style={{ background: 'var(--glass-2)' }}>
            <Paperclip size={20} color={getHex(color)} />
          </div>
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 600, color: '#fff', margin: 0 }}>Attach Note</h2>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{lead.first_name || 'Client'} • {lead.company_name || lead.company || 'Company'}</div>
          </div>
        </div>

        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="Type your note here... (e.g., Call back next Monday, Hot lead!)"
          style={{ width: '100%', height: 120, background: 'var(--bg-2)', border: '1px solid var(--glass-3)', borderRadius: 8, padding: 12, color: '#fff', fontSize: 13, resize: 'none', marginBottom: 16, outline: 'none' }}
        />

        <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
          {['red', 'green', 'blue'].map(c => (
            <label key={c} style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 12, color: 'var(--text-2)' }}>
              <input type="radio" name="noteColor" value={c} checked={color === c} onChange={() => setColor(c)} style={{ display: 'none' }} />
              <div style={{ width: 16, height: 16, borderRadius: '50%', border: color === c ? '2px solid #fff' : '2px solid transparent', background: getHex(c), outline: '2px solid transparent', outlineOffset: 2, boxShadow: color === c ? '0 0 10px ' + getHex(c) : 'none', transition: 'all 0.2s' }} />
              {c === 'red' ? 'Urgent / Hot' : c === 'green' ? 'Positive / Follow-up' : 'General Note'}
            </label>
          ))}
        </div>

        <button onClick={handleSave} disabled={saving} style={{ width: '100%', background: 'var(--accent)', color: '#fff', border: 'none', padding: '12px 0', borderRadius: 8, fontWeight: 500, cursor: 'pointer', opacity: saving ? 0.7 : 1, transition: 'all 0.2s' }}>
          {saving ? 'Saving...' : 'Save Note'}
        </button>
      </motion.div>
    </div>
  );
}

function App() {;

content = content.replace("function App() {", noteModalCode);

// 3. App States
const appStates =   const [selectedLead, setSelectedLead] = useState(null);
  const [noteModalLead, setNoteModalLead] = useState(null);

  const handleDeleteLead = async (leadId, e) => {
    if(e) e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this lead? This action cannot be undone.')) return;
    try {
      await supabase.from('leads').delete().eq('id', leadId);
      setLeads(prev => prev.filter(l => l.id !== leadId));
    } catch(err) { console.error('Delete error', err); }
  };

  const handleSaveNote = async (leadId, note, color) => {
    try {
      await supabase.from('leads').update({ manual_note: note, note_color: color }).eq('id', leadId);
      setLeads(prev => prev.map(l => l.id === leadId ? { ...l, manual_note: note, note_color: color } : l));
      setNoteModalLead(null);
    } catch(err) { console.error('Save note error', err); }
  };;

content = content.replace("  const [selectedLead, setSelectedLead] = useState(null);", appStates);

// 4. Props injection
content = content.replace(
  "onLeadClick={setSelectedLead} />;",
  "onLeadClick={setSelectedLead} onDeleteLead={handleDeleteLead} onNoteClick={setNoteModalLead} />;"
);
content = content.replace(
  "onLeadClick={setSelectedLead} />;",
  "onLeadClick={setSelectedLead} onDeleteLead={handleDeleteLead} onNoteClick={setNoteModalLead} />;"
); 

content = content.replace(
  "function DashboardPage({ stats, leads, loading, campaign, campaigns, selectedCampaignId, onCampaignChange, onRefresh, refreshing, onLeadClick }) {",
  "function DashboardPage({ stats, leads, loading, campaign, campaigns, selectedCampaignId, onCampaignChange, onRefresh, refreshing, onLeadClick, onDeleteLead, onNoteClick }) {"
);
content = content.replace(
  "<LeadsTable leads={leads.slice(0, 20)} loading={loading} onLeadClick={onLeadClick} />",
  "<LeadsTable leads={leads.slice(0, 20)} loading={loading} onLeadClick={onLeadClick} onDeleteLead={onDeleteLead} onNoteClick={onNoteClick} />"
);

content = content.replace(
  "function LeadsPage({ leads, loading, campaign, onLeadClick }) {",
  "function LeadsPage({ leads, loading, campaign, onLeadClick, onDeleteLead, onNoteClick }) {"
);
content = content.replace(
  "<LeadsTable leads={filtered} loading={loading} onLeadClick={onLeadClick} />",
  "<LeadsTable leads={filtered} loading={loading} onLeadClick={onLeadClick} onDeleteLead={onDeleteLead} onNoteClick={onNoteClick} />"
);

content = content.replace(
  "function LeadsTable({ leads, loading, onLeadClick }) {",
  "function LeadsTable({ leads, loading, onLeadClick, onDeleteLead, onNoteClick }) {"
);

// 5. LeadsTable header
content = content.replace(
  "<th className=\"col-sticky\" style={{ textAlign: 'center' }}>Intel</th>",
  "<th className=\"col-sticky\" style={{ textAlign: 'center', minWidth: 100 }}>Actions</th>"
);

// 6. LeadsTable name row
const nameOld =                 <td className="lead-name">
                  <div>{lead.first_name || '—'}</div>;
const nameNew =                 <td className="lead-name">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {lead.first_name || '—'}
                    {lead.manual_note && (
                      <div className="note-tooltip-wrapper" onClick={(e) => { e.stopPropagation(); onNoteClick && onNoteClick(lead); }}>
                        <Paperclip size={12} color={lead.note_color === 'red' ? '#ef4444' : lead.note_color === 'green' ? '#10b981' : lead.note_color === 'blue' ? '#3b82f6' : 'var(--text-3)'} />
                        <div className="note-tooltip">{lead.manual_note.length > 40 ? lead.manual_note.substring(0, 40) + '...' : lead.manual_note}</div>
                      </div>
                    )}
                  </div>;
content = content.replace(nameOld, nameNew);
content = content.replace(nameOld.replace('—', 'â€”'), nameNew.replace('—', 'â€”')); // fallback

// 7. LeadsTable actions row
const actionsOld =                 <td className="col-sticky" style={{ textAlign: 'center' }}>
                  <button
                    className={\msg-btn \\}
                    onClick={e => { e.stopPropagation(); onLeadClick && onLeadClick(lead); }}
                    title="View lead intelligence"
                  >
                    <Mail size={13} />
                  </button>
                </td>;
const actionsNew =                 <td className="col-sticky" style={{ textAlign: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                    <button
                      className={\msg-btn \\}
                      onClick={e => { e.stopPropagation(); onLeadClick && onLeadClick(lead); }}
                      title="View lead intelligence"
                    >
                      <Mail size={13} />
                    </button>
                    <button
                      className={\msg-btn \\}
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
                </td>;
content = content.replace(actionsOld, actionsNew);

// 8. NoteModal Presence
const modalOld =         <AnimatePresence>
          {selectedLead && (
            <LeadIntelPanel lead={selectedLead} onClose={() => setSelectedLead(null)} />
          )}
        </AnimatePresence>;
const modalNew =         <AnimatePresence>
          {selectedLead && (
            <LeadIntelPanel lead={selectedLead} onClose={() => setSelectedLead(null)} />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {noteModalLead && (
            <NoteModal lead={noteModalLead} onClose={() => setNoteModalLead(null)} onSave={handleSaveNote} />
          )}
        </AnimatePresence>;
content = content.replace(modalOld, modalNew);

fs.writeFileSync('src/App.jsx', content, 'utf8');
console.log("Successfully patched App.jsx!");
