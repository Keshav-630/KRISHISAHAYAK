import React, { useState } from 'react'
import { Upload, Camera, AlertTriangle, CheckCircle } from 'lucide-react'

const DiseaseDetection = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState(null)

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      setSelectedImage(file)
      setPreviewUrl(URL.createObjectURL(file))
      setResult(null)
    }
  }

  const analyzeImage = async () => {
    if (!selectedImage) return
    
    setIsAnalyzing(true)
    // Simulate API call
    setTimeout(() => {
      const mockResult = {
        disease: 'Tomato Blight',
        confidence: 92,
        description: 'Early blight is a common fungal disease that affects tomatoes.',
        treatment: [
          'Remove infected leaves immediately',
          'Apply copper-based fungicide',
          'Improve air circulation',
          'Avoid overhead watering'
        ],
        prevention: [
          'Rotate crops annually',
          'Use disease-resistant varieties',
          'Keep foliage dry',
          'Proper spacing between plants'
        ]
      }
      setResult(mockResult)
      setIsAnalyzing(false)
    }, 2000)
  }

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Plant Disease Detection</h1>
        <p className="text-gray-600 mb-6">
          Upload an image of your plant leaves to get AI-powered disease diagnosis and treatment recommendations.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-500 transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="cursor-pointer">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <div className="text-lg font-medium text-gray-900 mb-2">
                  Upload Plant Image
                </div>
                <p className="text-gray-500 text-sm">
                  Supported formats: JPG, PNG, WebP
                </p>
              </label>
            </div>

            {previewUrl && (
              <div className="text-center">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="max-w-full h-64 object-contain mx-auto rounded-lg"
                />
                <button
                  onClick={analyzeImage}
                  disabled={isAnalyzing}
                  className="mt-4 bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isAnalyzing ? 'Analyzing...' : 'Analyze Image'}
                </button>
              </div>
            )}
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {!result ? (
              <div className="bg-gray-50 rounded-lg p-8 text-center">
                <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No Analysis Yet
                </h3>
                <p className="text-gray-500">
                  Upload a plant image to get disease diagnosis and treatment recommendations.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className={`p-4 rounded-lg ${
                  result.confidence > 80 ? 'bg-red-50 border border-red-200' : 'bg-yellow-50 border border-yellow-200'
                }`}>
                  <div className="flex items-center mb-2">
                    {result.confidence > 80 ? (
                      <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
                    ) : (
                      <CheckCircle className="h-5 w-5 text-yellow-600 mr-2" />
                    )}
                    <h3 className="text-lg font-semibold text-gray-900">
                      {result.disease}
                    </h3>
                  </div>
                  <p className="text-gray-700 mb-2">{result.description}</p>
                  <div className="text-sm text-gray-600">
                    Confidence: <span className="font-medium">{result.confidence}%</span>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-semibold text-gray-900 mb-2">Recommended Treatment</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {result.treatment.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <h4 className="font-semibold text-gray-900 mb-2">Prevention Tips</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {result.prevention.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DiseaseDetection
