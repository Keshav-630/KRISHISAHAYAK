import React, { useState } from 'react'
import { Calculator, TrendingUp, Sun, Droplets, Thermometer } from 'lucide-react'

const CropRecommendation = () => {
  const [formData, setFormData] = useState({
    soilType: '',
    phLevel: 6.5,
    climate: '',
    region: '',
    season: '',
    waterAvailability: '',
    budget: ''
  })

  const [recommendations, setRecommendations] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const soilTypes = ['Sandy', 'Clay', 'Loamy', 'Silty', 'Peaty', 'Chalky']
  const climates = ['Tropical', 'Subtropical', 'Temperate', 'Arid', 'Semi-Arid']
  const seasons = ['Kharif', 'Rabi', 'Zaid', 'Whole Year']
  const regions = ['North', 'South', 'East', 'West', 'Central', 'Northeast']
  const waterOptions = ['High', 'Medium', 'Low', 'Irrigation Available']

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const getRecommendations = async () => {
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      const mockRecommendations = [
        {
          crop: 'Tomato',
          suitability: 'Very High',
          score: 92,
          yield: '15-20 tons/acre',
          season: 'Whole Year',
          investment: '₹50,000 - ₹70,000/acre',
          profit: '₹80,000 - ₹1,20,000/acre',
          market: 'High demand, stable prices',
          tips: [
            'Start with disease-resistant varieties',
            'Use drip irrigation for water efficiency',
            'Practice crop rotation',
            'Monitor for pest attacks regularly'
          ],
          requirements: {
            water: 'Medium',
            temperature: '20-30°C',
            rainfall: '600-800 mm'
          }
        },
        {
          crop: 'Wheat',
          suitability: 'High',
          score: 85,
          yield: '40-50 quintals/acre',
          season: 'Rabi',
          investment: '₹25,000 - ₹35,000/acre',
          profit: '₹40,000 - ₹60,000/acre',
          market: 'Government procurement available',
          tips: [
            'Sow during optimal temperature range',
            'Use certified seeds',
            'Apply balanced fertilization',
            'Control weeds effectively'
          ],
          requirements: {
            water: 'Medium',
            temperature: '10-25°C',
            rainfall: '500-750 mm'
          }
        },
        {
          crop: 'Potato',
          suitability: 'High',
          score: 88,
          yield: '20-25 tons/acre',
          season: 'Rabi',
          investment: '₹60,000 - ₹80,000/acre',
          profit: '₹70,000 - ₹1,00,000/acre',
          market: 'Good domestic and export demand',
          tips: [
            'Plant disease-free seed potatoes',
            'Ensure proper soil drainage',
            'Use mulching for moisture retention',
            'Harvest at right maturity stage'
          ],
          requirements: {
            water: 'High',
            temperature: '15-25°C',
            rainfall: '500-700 mm'
          }
        }
      ]
      
      setRecommendations(mockRecommendations)
      setIsLoading(false)
    }, 2000)
  }

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-100'
    if (score >= 80) return 'text-blue-600 bg-blue-100'
    if (score >= 70) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getSuitabilityColor = (suitability) => {
    switch (suitability) {
      case 'Very High': return 'text-green-700 bg-green-50 border-green-200'
      case 'High': return 'text-blue-700 bg-blue-50 border-blue-200'
      case 'Medium': return 'text-yellow-700 bg-yellow-50 border-yellow-200'
      default: return 'text-red-700 bg-red-50 border-red-200'
    }
  }

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Crop Recommendation</h1>
        <p className="text-gray-600 mb-6">
          Get personalized crop suggestions based on your soil, climate, and farming conditions.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Calculator className="h-5 w-5 mr-2 text-green-600" />
                Farm Details
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Soil Type
                  </label>
                  <select
                    value={formData.soilType}
                    onChange={(e) => handleInputChange('soilType', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select Soil Type</option>
                    {soilTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Soil pH Level: {formData.phLevel}
                  </label>
                  <input
                    type="range"
                    min="4"
                    max="9"
                    step="0.1"
                    value={formData.phLevel}
                    onChange={(e) => handleInputChange('phLevel', e.target.value)}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Acidic (4.0)</span>
                    <span>Neutral (6.5)</span>
                    <span>Alkaline (9.0)</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Climate
                    </label>
                    <select
                      value={formData.climate}
                      onChange={(e) => handleInputChange('climate', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select Climate</option>
                      {climates.map(climate => (
                        <option key={climate} value={climate}>{climate}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Region
                    </label>
                    <select
                      value={formData.region}
                      onChange={(e) => handleInputChange('region', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select Region</option>
                      {regions.map(region => (
                        <option key={region} value={region}>{region}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Season
                    </label>
                    <select
                      value={formData.season}
                      onChange={(e) => handleInputChange('season', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select Season</option>
                      {seasons.map(season => (
                        <option key={season} value={season}>{season}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Water Availability
                    </label>
                    <select
                      value={formData.waterAvailability}
                      onChange={(e) => handleInputChange('waterAvailability', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select Water Availability</option>
                      {waterOptions.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  onClick={getRecommendations}
                  disabled={isLoading || !formData.soilType || !formData.climate}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? 'Analyzing...' : 'Get Recommendations'}
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-6">
            {recommendations.length > 0 ? (
              <>
                <h2 className="text-xl font-semibold flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                  Recommended Crops
                </h2>
                
                <div className="space-y-4">
                  {recommendations.map((crop, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-lg font-semibold text-gray-900">{crop.crop}</h3>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSuitabilityColor(crop.suitability)}`}>
                            {crop.suitability} Suitability
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getScoreColor(crop.score)}`}>
                            Score: {crop.score}%
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
                        <div className="flex items-center">
                          <Sun className="h-4 w-4 text-yellow-500 mr-2" />
                          <span>Season: {crop.season}</span>
                        </div>
                        <div className="flex items-center">
                          <TrendingUp className="h-4 w-4 text-blue-500 mr-2" />
                          <span>Yield: {crop.yield}</span>
                        </div>
                        <div className="flex items-center">
                          <Droplets className="h-4 w-4 text-blue-400 mr-2" />
                          <span>Water: {crop.requirements.water}</span>
                        </div>
                        <div className="flex items-center">
                          <Thermometer className="h-4 w-4 text-red-500 mr-2" />
                          <span>Temp: {crop.requirements.temperature}</span>
                        </div>
                      </div>

                      <div className="bg-green-50 rounded-lg p-3 mb-3">
                        <div className="flex justify-between text-sm">
                          <span>Investment: {crop.investment}</span>
                          <span className="font-semibold text-green-700">Profit: {crop.profit}</span>
                        </div>
                      </div>

                      <div className="text-sm">
                        <h4 className="font-medium mb-2">Growing Tips:</h4>
                        <ul className="list-disc list-inside space-y-1 text-gray-600">
                          {crop.tips.map((tip, tipIndex) => (
                            <li key={tipIndex}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="bg-gray-50 rounded-lg p-8 text-center">
                <Calculator className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No Recommendations Yet
                </h3>
                <p className="text-gray-500">
                  Fill in your farm details to get personalized crop recommendations.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CropRecommendation
