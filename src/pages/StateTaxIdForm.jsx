import React, { useMemo, useState } from 'react';
import rules from '../../rules.json';

export default function StateTaxIdForm(){
  // Only states where a state tax ID is required.
  const states = useMemo(() => {
    try {
      return Object.entries(rules.states || {})
        .filter(([name, cfg]) => cfg?.tax_id?.required === true)
        .map(([name]) => name)
        .sort();
    } catch {
      return [];
    }
  }, []);

  const [form, setForm] = useState({
    state: '',
    businessName: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
  });
  const [status, setStatus] = useState('');

  function handleChange(e){
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e){
    e.preventDefault();
    setStatus('');
    try {
      const payload = new FormData();
      payload.set('name', form.contactName);
      payload.set('email', form.contactEmail);
      payload.set('message',
        `State Tax ID request\nState: ${form.state}\nBusiness: ${form.businessName}\nPhone: ${form.contactPhone}`
      );
      await fetch('/api/send-email', { method: 'POST', body: payload });
      setStatus('✅ Request submitted. We will follow up shortly.');
    } catch (err){
      setStatus('Something went wrong sending your request. Please try again.');
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">State Tax ID</h1>
      <p className="text-sm text-gray-600 mb-6">This is a standalone request. You will not be redirected to the EIN form.</p>
      <form onSubmit={handleSubmit} className="grid gap-3">
        <label className="text-sm">State (only states that require a state tax ID are listed)</label>
        <select name="state" value={form.state} onChange={handleChange} className="border p-2 rounded" required>
          <option value="">Select a State</option>
          {states.map(st => <option key={st} value={st}>{st}</option>)}
        </select>
        <input name="businessName" value={form.businessName} onChange={handleChange} placeholder="Business Name" className="border p-2 rounded" required/>
        <input name="contactName" value={form.contactName} onChange={handleChange} placeholder="Best Contact Name" className="border p-2 rounded" required/>
        <input name="contactEmail" value={form.contactEmail} onChange={handleChange} placeholder="Best Contact Email" className="border p-2 rounded" required/>
        <input name="contactPhone" value={form.contactPhone} onChange={handleChange} placeholder="Best Contact Phone" className="border p-2 rounded" required/>
        <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">Submit</button>
      </form>
      {status && <p className="mt-3 text-sm">{status}</p>}
    </div>
  );
}
