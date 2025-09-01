import React,{useState} from 'react'
import rules from '../../rules.json'
export default function Admin(){
  const [user,setUser]=useState('');const [pass,setPass]=useState('');const [ok,setOk]=useState(false)
  const [txt,setTxt]=useState(JSON.stringify(rules,null,2))
  async function login(e){e.preventDefault();const res=await fetch('/api/login',{method:'POST',body:new URLSearchParams({user,pass})});if(res.ok)setOk(true);else alert('Invalid credentials')}
  function download(){const blob=new Blob([txt],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='rules.json';a.click();URL.revokeObjectURL(url)}
  async function handleCSV(e){
    const file=e.target.files?.[0]; if(!file) return
    const text=await file.text()
    const lines=text.trim().split(/\r?\n/)
    const [headerLine,...rows]=lines
    const headers=headerLine.split(',').map(h=>h.trim())
    const out={states:{}}
    rows.forEach(line=>{
      const cols=line.split(',').map(c=>c.trim())
      const rec=Object.fromEntries(headers.map((h,i)=>[h,cols[i]]))
      const state=rec.state
      const llc=parseFloat(rec.llc_fee)||null
      const corp=parseFloat(rec.corp_fee)||null
      const dba=parseFloat(rec.dba_fee)||null
      const taxReq=(rec.tax_id_required||'').toLowerCase()==='true'
      const taxFee=parseFloat(rec.tax_id_fee)||0
      const publishing=(rec.publishing||'').toLowerCase()==='true'
      out.states[state]={llc_fee:llc,corp_fee:corp,dba_fee:dba,tax_id:{required:taxReq,fee:taxFee},publishing}
    })
    setTxt(JSON.stringify(out,null,2))
  }
  if(!ok){return <div className='max-w-sm mx-auto px-6 py-12'><h1 className='text-2xl font-bold'>Admin Login</h1>
    <form onSubmit={login} className='mt-6 space-y-3'><input required placeholder='Username' className='w-full border rounded p-2' value={user} onChange={e=>setUser(e.target.value)}/>
    <input required type='password' placeholder='Password' className='w-full border rounded p-2' value={pass} onChange={e=>setPass(e.target.value)}/>
    <button className='bg-brand-teal text-brand-navy font-semibold px-6 py-3 rounded-xl'>Login</button></form></div>}
  return <div className='max-w-5xl mx-auto px-6 py-12'>
    <h1 className='text-2xl font-bold'>Admin — Edit rules.json</h1>
    <p className='text-gray-600 mt-2'>Upload a CSV to replace all fees or edit JSON below, then download to commit.</p>
    <input type='file' accept='.csv' onChange={handleCSV} className='mt-3'/>
    <textarea className='w-full h-[500px] border rounded p-3 font-mono text-sm mt-4' value={txt} onChange={e=>setTxt(e.target.value)}/>
    <div className='mt-4'><button onClick={download} className='bg-brand-teal text-brand-navy font-semibold px-6 py-3 rounded-xl'>Download JSON</button></div>
  </div>
}