import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { name, email, phone, company, budget, service, message } = req.body || {};
    if (!name?.trim() || !email?.trim() || !message?.trim()) return res.status(400).json({ error: 'Name, email and project details are required.' });
    if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
    const { data, error } = await supabase.from('inquiries').insert({
      name: name.trim(), email: email.trim().toLowerCase(), phone: phone?.trim() || null,
      company: company?.trim() || null, budget: budget || null, service: service || null,
      message: message.trim(), status: 'new'
    }).select('id, created_at').single();
    if (error) throw error;
    return res.status(201).json(data);
  } catch (err) {
    console.error('Inquiry API error:', err);
    return res.status(500).json({ error: err.message });
  }
}
