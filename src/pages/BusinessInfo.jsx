import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function BusinessInfo(){
  const navigate = useNavigate();
  const [form, setForm] = useState({
    businessAddress: '',
    city: '',
    state: '',
    zip: '',
    ownerName: '',
    ownerEmail: '',
    ownerPhone: '',
  });

  function handleChange(e){
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleNext(e){
    e.preventDefault();
    // In a future pass, persist this to your backend or localStorage as needed.
    // For now, just move to the EIN form as requested in the flow.
    navigate('/ein');
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Business Information</h1>
      <form onSubmit={handleNext} className="grid grid-cols-1 gap-4">
        <input name="businessAddress" value={form.businessAddress} onChange={handleChange} placeholder="Business Address" className="border p-2 rounded"/>
        <div className="grid grid-cols-2 gap-4">
          <input name="city" value={form.city} onChange={handleChange} placeholder="City" className="border p-2 rounded"/>
          <input name="state" value={form.state} onChange={handleChange} placeholder="State" className="border p-2 rounded"/>
        </div>
        <input name="zip" value={form.zip} onChange={handleChange} placeholder="ZIP Code" className="border p-2 rounded"/>
        <input name="ownerName" value={form.ownerName} onChange={handleChange} placeholder="Owner Full Name" className="border p-2 rounded"/>
        <input name="ownerEmail" value={form.ownerEmail} onChange={handleChange} placeholder="Owner Email" className="border p-2 rounded"/>
        <input name="ownerPhone" value={form.ownerPhone} onChange={handleChange} placeholder="Owner Phone" className="border p-2 rounded"/>
        <div className="flex gap-3 mt-2">
          <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">Next: EIN Form</button>
        </div>
      </form>
    </div>
  );
}
