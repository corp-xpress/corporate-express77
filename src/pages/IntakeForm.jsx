import React, { useMemo, useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import rules from '../../rules.json'

const BASE = { LLC:125, CCORP:125, SCORP:149, DBA:50 }

export default function IntakeForm(){
  const navigate = useNavigate()
  const location = useLocation()

  const states = useMemo(() => Object.keys(rules.states || {}).sort(), [])

  const [entity, setEntity] = useState('LLC')
  const [state, setState] = useState(states.includes('New York') ? 'New York' : (states[0] || ''))
  const [addTaxId, setAddTaxId] = useState(false)
  const [publish, setPublish] = useState(false)
  const [publishingOption, setPublishingOption] = useState('')

  // Read ?entity & ?state on mount
  useEffect(() => {
    const q = new URLSearchParams(location.search)
    const e = q.get('entity')
    const s = q.get('state')
    if (e && ['LLC','CCORP','SCORP','DBA'].includes(e)) setEntity(e)
    if (s && states.includes(s)) setState(s)
  }, [location.search, states])

  const computed = useMemo(() => {
    const s = (rules.states || {})[state] || {}
    let total = BASE[entity] || 0

    if(entity === 'LLC' && typeof s.llc_fee === 'number') total += s.llc_fee
    if((entity === 'CCORP' || entity === 'SCORP') && typeof s.corp_fee === 'number') total += s.corp_fee
    if(entity === 'DBA' && typeof s.dba_fee === 'number') total += s.dba_fee

    const taxReq = !!(s?.tax_id?.required)
    const taxFee = Number(s?.tax_id?.fee || 0)
    if (addTaxId && taxReq) total += taxFee + 100

    if (entity === 'LLC' && s.publishing && publish) {
      if (state === 'New York' && publishingOption === 'albani') total = 750
    }

    return { total: isFinite(total) ? total : null, taxReq }
  }, [entity, state, addTaxId, publish, publishingOption])

  async function submit(e){
    e.preventDefault()
    try {
      const form = new FormData(e.target)
      await fetch('/api/send-intake', { method: 'POST', body: form })
    } catch {}
    const params = new URLSearchParams({
      entity,
      state,
      addTaxId: addTaxId ? '1' : '0',
      publish: publish ? '1' : '0',
      publishingOption: publishingOption || ''
    })
    navigate(`/business-info?${params.toString()}`, { replace: true })
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold">Start Intake</h1>
      <p className="text-gray-600 mt-1">Answer a few questions. You’ll see the estimated price based on your selections.</p>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm">Entity Type</label>
          <select className="w-full mt-1 border rounded p-2" value={entity} onChange={e=>setEntity(e.target.value)}>
            <option value="LLC">LLC</option>
            <option value="CCORP">C-Corp</option>
            <option value="SCORP">S-Corp</option>
            <option value="DBA">DBA</option>
          </select>
        </div>

        <div>
          <label className="block text-sm">State</label>
          <select className="w-full mt-1 border rounded p-2" value={state} onChange={e=>setState(e.target.value)}>
            {states.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="col-span-full">
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={addTaxId} onChange={e=>setAddTaxId(e.target.checked)} />
            Add State Tax ID (only applies where required)
          </label>
        </div>

        {entity === 'LLC' && (rules.states?.[state]?.publishing === true) && (
          <div className="col-span-full">
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={publish} onChange={e=>setPublish(e.target.checked)} />
              Add Publishing
            </label>
            {publish && (
              <div className="mt-2">
                <label className="block text-sm">Publishing Option</label>
                <select className="w-full mt-1 border rounded p-2" value={publishingOption} onChange={e=>setPublishingOption(e.target.value)}>
                  <option value="">Select an option</option>
                  {state === 'New York' && <option value="albani">Albani Express Package — $750</option>}
                  <option value="county">County Quote</option>
                </select>
              </div>
            )}
          </div>
        )}

        <div className="col-span-full">
          <div className="bg-gray-50 border rounded p-3 text-sm">
            Estimated Total: {computed.total === null ? '—' : `$${computed.total}`}
          </div>
        </div>
      </div>

      <form onSubmit={submit} className="mt-8 grid gap-3 pb-24">
        <label className="block">
          <span className="text-sm">Business Legal Name</span>
          <input required name="legal_name" className="w-full border rounded p-2"/>
        </label>
        <label className="block">
          <span className="text-sm">Alternative Name</span>
          <input name="alt_name" className="w-full border rounded p-2"/>
        </label>

        {/* sticky next button for visibility on mobile */}
        <div className="fixed bottom-4 left-0 right-0 flex justify-center pointer-events-none">
          <button type="submit" className="pointer-events-auto bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg">
            Next
          </button>
        </div>
      </form>
    </div>
  )
}
