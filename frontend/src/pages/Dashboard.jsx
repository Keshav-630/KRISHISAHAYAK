import React from 'react'
import { Link } from 'react-router-dom'
import { Camera, ShoppingCart, Wheat, TestTube, Video, MessageCircle, Tractor, Phone, TrendingUp, Users, Sprout } from 'lucide-react'

const Dashboard = () => {
  const features = [
    {
      icon: Camera,
      title: 'Disease Detection',
      description: 'Upload plant images for AI-powered disease diagnosis',
      path: '/disease-detection',
      color: 'bg-red-500'
    },
    {
      icon: Wheat,
      title: 'Crop Recommendation',
      description: 'Get personalized crop suggestions based on soil and climate',
      path: '/crop-recommendation',
      color: 'bg-amber-500'
    },
    {
      icon: TestTube,
      title: 'Soil Testing',
      description: 'Book professional soil testing services',
      path: '/soil-testing',
      color: 'bg-emerald-500'
    },
    {
      icon: ShoppingCart,
      title: 'Marketplace',
      description: 'Buy and sell agricultural products',
      path: '/market',
      color: 'bg-blue-500'
    },
    {
      icon: Video,
      title: 'Video Guides',
      description: 'Learn from expert farming tutorials',
      path: '/video-guides',
      color: 'bg-purple-500'
    },
    {
      icon: MessageCircle,
      title: 'Krishi Assistant',
      description: '24/7 AI chatbot for farming queries',
      path: '/chat-bot',
      color: 'bg-indigo-500'
    },
    {
      icon: Tractor,
      title: 'Rent Machines',
      description: 'Rent agricultural equipment',
      path: '/machine-rental',
      color: 'bg-orange-500'
    },
    {
      icon: Phone,
      title: 'Expert Connect',
      description: 'Connect with agricultural experts',
      path: '/expert-connect',
      color: 'bg-teal-500'
    }
  ]

  const stats = [
    { icon: Users, label: 'Farmers Helped', value: '10,000+' },
    { icon: Sprout, label: 'Crops Analyzed', value: '50,000+' },
    { icon: TrendingUp, label: 'Success Rate', value: '95%' }
  ]

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to <span className="text-green-600">KRISHISAHAYAK</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Your comprehensive digital companion for modern farming. Get AI-powered insights, 
          connect with experts, and access all farming resources in one place.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center">
              <Icon className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          )
        })}
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <Link
              key={index}
              to={feature.path}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 group"
            >
              <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </Link>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="mt-12 bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            to="/disease-detection"
            className="flex items-center p-4 border border-green-200 rounded-lg hover:bg-green-50 transition-colors"
          >
            <Camera className="h-6 w-6 text-green-600 mr-3" />
            <span>Scan Plant Disease</span>
          </Link>
          <Link
            to="/chat-bot"
            className="flex items-center p-4 border border-green-200 rounded-lg hover:bg-green-50 transition-colors"
          >
            <MessageCircle className="h-6 w-6 text-green-600 mr-3" />
            <span>Ask Farming Question</span>
          </Link>
          <Link
            to="/soil-testing"
            className="flex items-center p-4 border border-green-200 rounded-lg hover:bg-green-50 transition-colors"
          >
            <TestTube className="h-6 w-6 text-green-600 mr-3" />
            <span>Book Soil Test</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
