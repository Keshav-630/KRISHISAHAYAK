import React, { useState } from 'react'
import { Phone, Video, MessageCircle, Star, MapPin, Calendar, Filter, Search, Clock } from 'lucide-react'

const ExpertConnect = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialization, setSelectedSpecialization] = useState('all')
  const [showBooking, setShowBooking] = useState(false)
  const [selectedExpert, setSelectedExpert] = useState(null)
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    duration: '30',
    type: 'video',
    message: ''
  })

  const specializations = [
    'all', 'soil', 'crop', 'pest', 'irrigation', 'organic', 'market', 'equipment'
  ]

  const experts = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      specialization: 'soil',
      experience: '15 years',
      rating: 4.8,
      consultations: 1247,
      responseTime: '2 hours',
      location: 'Pune, Maharashtra',
      image: '/api/placeholder/100/100',
      available: true,
      fee: 500,
      languages: ['Hindi', 'English', 'Marathi'],
      expertise: ['Soil Health', 'Fertilizer', 'Soil Testing'],
      description: 'Expert in soil science and nutrient management with extensive research experience.'
    },
    {
      id: 2,
      name: 'Dr. Priya Singh',
      specialization: 'pest',
      experience: '12 years',
      rating: 4.9,
      consultations: 892,
      responseTime: '1 hour',
      location: 'Delhi',
      image: '/api/placeholder/100/100',
      available: true,
      fee: 600,
      languages: ['Hindi', 'English'],
      expertise: ['Pest Control', 'IPM', 'Organic Solutions'],
      description: 'Specialized in integrated pest management and organic farming solutions.'
    },
    {
      id: 3,
      name: 'Dr. Amit Sharma',
      specialization: 'crop',
      experience: '18 years',
      rating: 4.7,
      consultations: 1563,
      responseTime: '4 hours',
      location: 'Bangalore, Karnataka',
      image: '/api/placeholder/100/100',
      available: false,
      fee: 700,
      languages: ['Hindi', 'English', 'Kannada'],
      expertise: ['Crop Selection', 'Yield Optimization', 'Hybrid Varieties'],
      description: 'Crop science expert with focus on high-yield variety selection and cultivation.'
    },
    {
      id: 4,
      name: 'Eng. Sunil Patel',
      specialization: 'irrigation',
      experience: '10 years',
      rating: 4.6,
      consultations: 567,
      responseTime: '3 hours',
      location: 'Ahmedabad, Gujarat',
      image: '/api/placeholder/100/100',
      available: true,
      fee: 400,
      languages: ['Hindi', 'Gujarati', 'English'],
      expertise: ['Drip Irrigation', 'Water Management', 'System Design'],
      description: 'Irrigation engineer specializing in water-efficient farming systems.'
    },
    {
      id: 5,
      name: 'Dr. Anjali Mehta',
      specialization: 'organic',
      experience: '8 years',
      rating: 4.8,
      consultations: 423,
      responseTime: '2 hours',
      location: 'Chennai, Tamil Nadu',
      image: '/api/placeholder/100/100',
      available: true,
      fee: 550,
      languages: ['Hindi', 'English', 'Tamil'],
      expertise: ['Organic Farming', 'Certification', 'Market Access'],
      description: 'Organic farming specialist helping farmers transition to sustainable practices.'
    },
    {
      id: 6,
      name: 'Mr. Ramesh Joshi',
      specialization: 'market',
      experience: '20 years',
      rating: 4.5,
      consultations: 978,
      responseTime: '6 hours',
      location: 'Mumbai, Maharashtra',
      image: '/api/placeholder/100/100',
      available: true,
      fee: 450,
      languages: ['Hindi', 'Marathi', 'English'],
      expertise: ['Market Analysis', 'Price Trends', 'Export Opportunities'],
      description: 'Agricultural market expert with extensive network and market insights.'
    }
  ]

  const filteredExperts = experts.filter(expert => {
    const matchesSearch = expert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expert.expertise.some(exp => exp.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesSpecialization = selectedSpecialization === 'all' || expert.specialization === selectedSpecialization
    return matchesSearch && matchesSpecialization
  })

  const handleBookConsultation = (expert) => {
    setSelectedExpert(expert)
    setShowBooking(true)
  }

  const submitBooking = (e) => {
    e.preventDefault()
    // Handle booking logic here
    alert(`Consultation booked with ${selectedExpert.name} for ${bookingData.date} at ${bookingData.time}`)
    setShowBooking(false)
    setSelectedExpert(null)
    setBookingData({
      date: '',
      time: '',
      duration: '30',
      type: 'video',
      message: ''
    })
  }

  if (showBooking && selectedExpert) {
    return (
      <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Book Consultation</h1>
          
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mr-4">
                <span className="text-gray-600">Photo</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{selectedExpert.name}</h3>
                <p className="text-gray-600">{selectedExpert.specialization.charAt(0).toUpperCase() + selectedExpert.specialization.slice(1)} Expert</p>
                <p className="text-green-600 font-semibold">₹{selectedExpert.fee} for {bookingData.duration} minutes</p>
              </div>
            </div>
          </div>

          <form onSubmit={submitBooking} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Consultation Date *
                </label>
                <input
                  type="date"
                  required
                  value={bookingData.date}
                  onChange={(e) => setBookingData(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preferred Time *
                </label>
                <input
                  type="time"
                  required
                  value={bookingData.time}
                  onChange={(e) => setBookingData(prev => ({ ...prev, time: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Duration
                </label>
                <select
                  value={bookingData.duration}
                  onChange={(e) => setBookingData(prev => ({ ...prev, duration: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="30">30 minutes</option>
                  <option value="45">45 minutes</option>
                  <option value="60">60 minutes</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Consultation Type
                </label>
                <select
                  value={bookingData.type}
                  onChange={(e) => setBookingData(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="video">Video Call</option>
                  <option value="phone">Phone Call</option>
                  <option value="message">Message</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Question or Issue
              </label>
              <textarea
                value={bookingData.message}
                onChange={(e) => setBookingData(prev => ({ ...prev, message: e.target.value }))}
                rows="4"
                placeholder="Describe your farming issue or question in detail..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => setShowBooking(false)}
                className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Book Consultation - ₹{selectedExpert.fee}
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Expert Connect</h1>
        <p className="text-gray-600 mb-6">
          Connect with agricultural experts for personalized advice and consultation.
        </p>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search experts or specialties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
          
          <select
            value={selectedSpecialization}
            onChange={(e) => setSelectedSpecialization(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {specializations.map(spec => (
              <option key={spec} value={spec}>
                {spec.charAt(0).toUpperCase() + spec.slice(1)}
              </option>
            ))}
          </select>

          <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
            <span className="text-sm text-gray-600">{filteredExperts.length} experts</span>
            <Filter className="h-5 w-5 text-gray-500" />
          </div>
        </div>

        {/* Experts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExperts.map(expert => (
            <div key={expert.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start mb-4">
                <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mr-4">
                  <span className="text-gray-600 text-sm">Photo</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-lg text-gray-900">{expert.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      expert.available 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {expert.available ? 'Available' : 'Busy'}
                    </span>
                  </div>
                  <p className="text-gray-600 capitalize">{expert.specialization} Expert</p>
                  <div className="flex items-center mt-1">
                    <Star className="h-4 w-4 text-yellow-400 mr-1" />
                    <span className="text-sm text-gray-600">{expert.rating}</span>
                    <span className="text-sm text-gray-500 ml-2">({expert.consultations})</span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-3">{expert.description}</p>
                
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{expert.location}</span>
                </div>
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>Avg. response: {expert.responseTime}</span>
                </div>
                <div className="text-sm text-gray-500">
                  Experience: {expert.experience}
                </div>
              </div>

              <div className="mb-4">
                <div className="flex flex-wrap gap-1 mb-2">
                  {expert.expertise.map((skill, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="text-sm text-gray-500">
                  Languages: {expert.languages.join(', ')}
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="text-lg font-bold text-green-600">₹{expert.fee}</div>
                <div className="flex space-x-2">
                  <button className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors">
                    <MessageCircle className="h-4 w-4" />
                  </button>
                  <button 
                    disabled={!expert.available}
                    onClick={() => handleBookConsultation(expert)}
                    className={`flex items-center px-4 py-2 rounded-lg font-medium ${
                      expert.available
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredExperts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No experts found matching your criteria.</p>
          </div>
        )}

        {/* How it Works */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-6">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { step: '1', title: 'Choose Expert', description: 'Select from verified agricultural experts' },
              { step: '2', title: 'Book Session', description: 'Schedule at your convenient time' },
              { step: '3', title: 'Get Advice', description: 'Connect via video, phone or chat' },
              { step: '4', title: 'Implement', description: 'Apply expert recommendations' }
            ].map((item, index) => (
              <div key={index} className="text-center p-4 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg">
                <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExpertConnect
