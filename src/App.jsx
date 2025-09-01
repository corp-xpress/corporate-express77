import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Services from './pages/Services'
import Pricing from './pages/Pricing'
import IntakeForm from './pages/IntakeForm'
import EINForm from './pages/EINForm'
import Navbar from './components/Navbar'
import BusinessInfo from './pages/BusinessInfo'
import PublishForm from './pages/PublishForm'
import StateTaxIdForm from './pages/StateTaxIdForm'

export default function App(){
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/pricing" element={<Pricing/>}/>
        <Route path="/intake" element={<IntakeForm/>}/>
        <Route path="/ein" element={<EINForm/>}/>
        <Route path="/business-info" element={<BusinessInfo/>}/>
  <Route path="/publish" element={<PublishForm/>}/>
  <Route path="/state-tax-id" element={<StateTaxIdForm/>}/>
</Routes>
    </div>
  )
}
