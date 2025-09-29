import React, { useState } from 'react'
import { Calendar, MapPin, Phone, Mail, TestTube, Clock, CheckCircle } from 'lucide-react'

const SoilTesting = () => {
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    farmSize: '',
    preferredDate: '',
    soilType: '',
    currentCrops: '',
    issues: ''
  })

  const [isBooked, setIsBooked] = useState(false)
  const [bookingId, setBookingId] = useState('')

  const handleInputChange = (field, value) => {
    setBookingData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleBooking = async (e) => {
    e.preventDefault()
    
    // Simulate API call
    setTimeout(() => {
      const newBookingId = 'ST' + Math.random().toString(36).substr(2, 8).toUpperCase()
      setBookingId(newBookingId)
      setIsBooked(true)
    }, 1500)
  }

  const soilTests = [
    {
      name: 'Basic Soil Test',
      price: '₹499',
      tests: ['pH Level', 'NPK Basics', 'Soil Texture'],
      duration: '2-3 days',
      bestFor: 'Small farms, home gardens'
    },
    {
      name: 'Advanced Soil Test',
      price: '₹1,199',
      tests: ['Complete NPK', 'Micronutrients', 'Organic Matter', 'CEC', 'Soil Health'],
      duration: '4-5 days',
      bestFor: 'Commercial farming, large areas'
    },
    {
      name: 'Premium Soil Health',
      price: '₹2,499',
      tests: ['All Advanced Tests', 'Microbial Analysis', 'Heavy Metal Test', 'Custom Recommendations'],
      duration: '5-7 days',
      bestFor: 'Organic farming, export crops'
    }
  ]

  const benefits = [
    {
      icon: TestTube,
      title: 'Accurate Analysis',
      description: 'Professional lab testing with precise results'
    },
    {
      icon: Clock,
      title: 'Quick Results',
      description: 'Get your soil report within 2-7 days'
    },
    {
      icon: CheckCircle,
      title: 'Expert Recommendations',
      description: 'Personalized fertilizer and treatment advice'
    }
  ]

  if (isBooked) {
    return (
      <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-gray-600 mb-6">
            Your soil testing service has been successfully booked.
          </p>
          
          <div className="bg-green-50 rounded-lg p-6 max-w-md mx-auto mb-6">
            <div className="text-2xl font-bold text-green-800 mb-2">{bookingId}</div>
            <div className="text-green-700">Booking Reference Number</div>
          </div>

          <div className="bg-blue-50 rounded-lg p-6 max-w-md mx-auto text-left">
            <h3 className="font-semibold text-gray-900 mb-3">What happens next?</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Our technician will contact you within 24 hours</li>
              <li>• Soil sample collection scheduled for {bookingData.preferredDate}</li>
              <li>• Detailed report delivered in 3-5 business days</li>
              <li>• Free consultation with our agronomist included</li>
            </ul>
          </div>

          <button
            onClick={() => {
              setIsBooked(false)
              setBookingData({
                name: '',
                email: '',
                phone: '',
                address: '',
                farmSize: '',
                preferredDate: '',
                soilType: '',
                currentCrops: '',
                issues: ''
              })
            }}
            className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Book Another Test
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Soil Testing Services</h1>
        <p className="text-gray-600 mb-6">
          Professional soil testing to optimize your crop yield and soil health.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Test Packages */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-4">Choose Your Test Package</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {soilTests.map((test, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{test.name}</h3>
                  <div className="text-2xl font-bold text-green-600 mb-3">{test.price}</div>
                  
                  <ul className="space-y-2 mb-4">
                    {test.tests.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="text-sm text-gray-500 mb-2">
                    <Clock className="h-4 w-4 inline mr-1" />
                    Results in: {test.duration}
                  </div>
                  <div className="text-sm text-gray-500">
                    Best for: {test.bestFor}
                  </div>
                </div>
              ))}
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <div key={index} className="text-center">
                    <Icon className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900 mb-1">{benefit.title}</h4>
                    <p className="text-sm text-gray-600">{benefit.description}</p>
                  </div>
                )
              })}
            </div>

            {/* Booking Form */}
            <h2 className="text-2xl font-semibold mb-4">Book Your Soil Test</h2>
            <form onSubmit={handleBooking} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={bookingData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={bookingData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={bookingData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Farm Address *
                </label>
                <textarea
                  required
                  value={bookingData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  rows="2"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Farm Size (acres) *
                  </label>
                  <input
                    type="number"
                    required
                    value={bookingData.farmSize}
                    onChange={(e) => handleInputChange('farmSize', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={bookingData.preferredDate}
                    onChange={(e) => handleInputChange('preferredDate', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Current Soil Type
                  </label>
                  <select
                    value={bookingData.soilType}
                    onChange={(e) => handleInputChange('soilType', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select Soil Type</option>
                    <option value="sandy">Sandy</option>
                    <option value="clay">Clay</option>
                    <option value="loamy">Loamy</option>
                    <option value="silty">Silty</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Current Crops
                  </label>
                  <input
                    type="text"
                    value={bookingData.currentCrops}
                    onChange={(e) => handleInputChange('currentCrops', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Specific Issues or Concerns
                </label>
                <textarea
                  value={bookingData.issues}
                  onChange={(e) => handleInputChange('issues', e.target.value)}
                  rows="3"
                  placeholder="E.g., low yield, plant diseases, poor growth..."
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Book Soil Test - ₹499
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Why Test Your Soil?</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Optimize fertilizer usage</li>
                <li>• Increase crop yield by 15-25%</li>
                <li>• Reduce input costs</li>
                <li>• Prevent soil degradation</li>
                <li>• Get personalized recommendations</li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Service Includes</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Free soil sample collection</li>
                <li>• Professional lab analysis</li>
                <li>• Detailed report with recommendations</li>
                <li>• Free consultation with agronomist</li>
                <li>• Digital and printed reports</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Contact Information</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <Phone className="h-4 w-4 text-gray-500 mr-2" />
                  <span>+91-9876543210</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-4 w-4 text-gray-500 mr-2" />
                  <span>soil-test@farmassist.com</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-gray-500 mr-2" />
                  <span>Mon-Sat: 9 AM - 6 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SoilTesting
