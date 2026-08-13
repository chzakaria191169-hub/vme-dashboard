const fs = require('fs');

const path = 'src/App.jsx';
let content = fs.readFileSync(path, 'utf8');

const targetStr = `    const { data, error } = await supabase.from('leads').select('*').eq('campaign_id', cid).order('id', { ascending: false }).range(0, 9999);
    if (error) console.error(error);
    if (data) {
      setStats({
        total: data.length,
        new: data.filter(l => l.status === 'new').length,
        sent: data.filter(l => l.status === 'cold_email_sent' || l.status === 'sent').length,
        followups: data.filter(l => ['follow_up_1_sent', 'follow_up_2_sent', 'follow_up_3_sent', 'followup_1', 'followup_2', 'followup_3'].includes(l.status)).length,
        replied: data.filter(l => l.status === 'replied').length,
        archived: data.filter(l => l.status === 'archived').length,
        bounced: data.filter(l => l.status === 'bounced').length,
        interested: data.filter(l => l.status === 'interested').length,
        meeting_booked: data.filter(l => l.status === 'meeting_booked').length,
      });
      setLeads(data);
    }`;

const newStr = `    const { data, error } = await supabase.from('leads').select('*, lead_workspace(*), lead_contacts(*)').eq('campaign_id', cid).order('id', { ascending: false }).range(0, 9999);
    if (error) console.error(error);
    if (data) {
      setStats({
        total: data.length,
        new: data.filter(l => l.status === 'new').length,
        sent: data.filter(l => l.status === 'cold_email_sent' || l.status === 'sent').length,
        followups: data.filter(l => ['follow_up_1_sent', 'follow_up_2_sent', 'follow_up_3_sent', 'followup_1', 'followup_2', 'followup_3'].includes(l.status)).length,
        replied: data.filter(l => l.status === 'replied').length,
        archived: data.filter(l => l.status === 'archived').length,
        bounced: data.filter(l => l.status === 'bounced').length,
        interested: data.filter(l => l.status === 'interested').length,
        meeting_booked: data.filter(l => l.status === 'meeting_booked').length,
      });
      const mergedLeads = data.map(lead => {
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
      setLeads(mergedLeads);
    }`;

if (content.includes(targetStr)) {
  content = content.replace(targetStr, newStr);
  fs.writeFileSync(path, content, 'utf8');
  console.log("Success! App.jsx patched.");
} else {
  // Try CRLF
  const targetCRLF = targetStr.replace(/\n/g, '\r\n');
  const newCRLF = newStr.replace(/\n/g, '\r\n');
  if (content.includes(targetCRLF)) {
    content = content.replace(targetCRLF, newCRLF);
    fs.writeFileSync(path, content, 'utf8');
    console.log("Success! App.jsx patched with CRLF.");
  } else {
    console.log("Failed to find target string. Check App.jsx");
  }
}
