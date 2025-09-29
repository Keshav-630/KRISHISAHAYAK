import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import DiseaseDetection from './pages/DiseaseDetection'
import Market from './pages/Market'
import CropRecommendation from './pages/CropRecommendation'
import SoilTesting from './pages/SoilTesting'
import VideoGuides from './pages/VideoGuides'
import ChatBot from './pages/ChatBot'
import MachineRental from './pages/MachineRental'
import ExpertConnect from './pages/ExpertConnect'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/disease-detection" element={<DiseaseDetection />} />
          <Route path="/market" element={<Market />} />
          <Route path="/crop-recommendation" element={<CropRecommendation />} />
          <Route path="/soil-testing" element={<SoilTesting />} />
          <Route path="/video-guides" element={<VideoGuides />} />
          <Route path="/chat-bot" element={<ChatBot />} />
          <Route path="/machine-rental" element={<MachineRental />} />
          <Route path="/expert-connect" element={<ExpertConnect />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
