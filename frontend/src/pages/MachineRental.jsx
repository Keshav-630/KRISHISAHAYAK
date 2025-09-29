import React, { useState } from 'react'
import { Tractor, Calendar, MapPin, Star, Clock, Filter, Search } from 'lucide-react'

const MachineRental = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLocation, setSelectedLocation] = useState('')
  const [rentalData, setRentalData] = useState({
    machineId: '',
    startDate: '',
    endDate: '',
    name: '',
    phone: '',
    address: ''
  })
  const [showBooking, setShowBooking] = useState(false)

  const categories = ['all', 'tractor', 'harvester', 'irrigation', 'sprayer', 'tiller']
  const locations = ['Pune', 'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad']

  const machines = [
    {
      id: 1,
      name: 'Mahindra 575 DI Tractor',
      category: 'tractor',
      price: 1500,
      unit: 'day',
      owner: 'Farm Equipment Rentals',
      location: 'Pune, Maharashtra',
      rating: 4.7,
      image: '/api/placeholder/200/150',
      available: true,
      features: ['45 HP', 'Diesel', '4WD', 'AC Cabin'],
      minRental: 3
    },
    {
      id: 2,
      name: 'Combine Harvester',
      category: 'harvester',
      price: 8000,
      unit: 'day',
      owner: 'Harvest Pro Services',
      location: 'Mumbai, Maharashtra',
      rating: 4.8,
      image: '/api/placeholder/200/150',
      available: true,
      features: ['Rice & Wheat', 'Auto Steering', 'Grain Tank'],
      minRental: 1
    },
    {
      id: 3,
      name: 'Drip Irrigation System',
      category: 'irrigation',
      price: 500,
      unit: 'acre/day',
      owner: 'Water Solutions',
      location: 'Bangalore, Karnataka',
      rating: 4.5,
      image: '/api/placeholder/200/150',
      available: true,
      features: ['Complete Setup', 'Fertigation', 'Automation'],
      minRental: 5
    },
    {
      id: 4,
      name: 'Power Sprayer',
      category: 'sprayer',
      price: 800,
      unit: 'day',
      owner: 'Crop Care Equipment',
      location: 'Delhi',
      rating: 4.6,
      image: '/api/placeholder/200/150',
      available: false,
      features: ['500L Tank', 'Boom Spray', 'High Pressure'],
      minRental: 2
    },
    {
      id: 5,
      name: 'Rotary Tiller',
      category: 'tiller',
      price: 1200,
      unit: 'day',
      owner: 'Soil Masters',
      location: 'Chennai, Tamil Nadu',
      rating: 4.4,
      image: '/api/placeholder/200/150',
      available: true,
      features: ['Heavy Duty', 'Adjustable Depth', 'Quick Hitch'],
      minRental: 2
    },
    {
      id: 6,
      name: 'Mini Tractor',
      category: 'tractor',
      price: 1000,
      unit: 'day',
      owner: 'Small Farm Solutions',
      location: 'Hyderabad, Telangana',
      rating: 4.3,
      image: '/api/placeholder/200/150',
      available: true,
      features: ['25 HP', 'Compact', 'Fuel Efficient'],
      minRental: 3
    }
  ]

  const filteredMachines = machines.filter(machine => {
    const matchesSearch = machine.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || machine.category === selectedCategory
    const matchesLocation = !selectedLocation || machine.location.includes(selectedLocation)
    return matchesSearch && matchesCategory && matchesLocation
  })

  const handleBooking = (machineId) => {
    setRentalData(prev => ({ ...prev, machineId }))
    setShowBooking(true)
  }

  const submitBooking = (e) => {
    e.preventDefault()
    // Handle booking logic here
    alert('Booking submitted successfully!')
    setShowBooking(false)
    setRentalData({
      machineId: '',
      startDate: '',
      endDate: '',
      name: '',
      phone: '',
      address: ''
    })
  }

  if (showBooking) {
    const selectedMachine = machines.find(m => m.id === rentalData.machineId)
    
    return (
      <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Book Machine</h1>
          
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-gray-900">{selectedMachine?.name}</h3>
            <p className="text-gray-600">₹{selectedMachine?.price}/{selectedMachine?.unit}</p>
          </div>

          <form onSubmit={submitBooking} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start Date *
                </label>
                <input
                  type="date"
                  required
                  value={rentalData.startDate}
                  onChange={(e) => setRentalData(prev => ({ ...prev, startDate: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  End Date *
                </label>
                <input
                  type="date"
                  required
                  value={rentalData.endDate}
                  onChange={(e) => setRentalData(prev => ({ ...prev, endDate: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={rentalData.name}
                  onChange={(e) => setRentalData(prev => ({ ...prev, name: e.target.value }))}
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
                  value={rentalData.phone}
                  onChange={(e) => setRentalData(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Delivery Address *
              </label>
              <textarea
                required
                value={rentalData.address}
                onChange={(e) => setRentalData(prev => ({ ...prev, address: e.target.value }))}
                rows="3"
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
                Confirm Booking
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Machine Rental</h1>
        <p className="text-gray-600 mb-6">
          Rent agricultural equipment and machinery for your farming needs.
        </p>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search machines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>

          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">All Locations</option>
            {locations.map(location => (
              <option key={location} value={location}>{location}</option>
            ))}
          </select>
        </div>

        {/* Machines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMachines.map(machine => (
            <div key={machine.id} className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
                <Tractor className="h-12 w-12 text-gray-500" />
              </div>
              
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg text-gray-900">{machine.name}</h3>
                  <span className="text-sm text-gray-500 capitalize">{machine.category}</span>
                </div>
                
                <div className="flex items-center mb-2">
                  <MapPin className="h-4 w-4 text-gray-400 mr-1" />
                  <span className="text-sm text-gray-600">{machine.location}</span>
                </div>
                
                <div className="flex items-center mb-3">
                  <Star className="h-4 w-4 text-yellow-400 mr-1" />
                  <span className="text-sm text-gray-600">{machine.rating}</span>
                  <span className="text-sm text-gray-500 ml-2">by {machine.owner}</span>
                </div>

                <div className="mb-3">
                  <div className="flex flex-wrap gap-1 mb-2">
                    {machine.features.map((feature, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center mb-3">
                  <div>
                    <span className="text-2xl font-bold text-green-600">₹{machine.price}</span>
                    <span className="text-gray-500 text-sm ml-1">/{machine.unit}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    machine.available 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {machine.available ? 'Available' : 'Not Available'}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Min. rental: {machine.minRental} days</span>
                  <button 
                    disabled={!machine.available}
                    onClick={() => handleBooking(machine.id)}
                    className={`flex items-center px-4 py-2 rounded-lg font-medium ${
                      machine.available
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    {machine.available ? 'Book Now' : 'Not Available'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredMachines.length === 0 && (
          <div className="text-center py-12">
            <Tractor className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No machines found matching your criteria.</p>
          </div>
        )}

        {/* Rental Benefits */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-blue-50 rounded-lg">
            <Tractor className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">No Maintenance Cost</h3>
            <p className="text-sm text-gray-600">We handle all maintenance and repairs</p>
          </div>
          <div className="text-center p-6 bg-green-50 rounded-lg">
            <Clock className="h-8 w-8 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Flexible Rental Periods</h3>
            <p className="text-sm text-gray-600">Rent by day, week, or month</p>
          </div>
          <div className="text-center p-6 bg-purple-50 rounded-lg">
            <MapPin className="h-8 w-8 text-purple-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Free Delivery</h3>
            <p className="text-sm text-gray-600">We deliver and pickup from your farm</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MachineRental
