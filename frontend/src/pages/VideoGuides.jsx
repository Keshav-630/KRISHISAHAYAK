import React, { useState } from 'react'
import { Play, Clock, User, ThumbsUp, Search, Filter, Bookmark } from 'lucide-react'

const VideoGuides = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [bookmarkedVideos, setBookmarkedVideos] = useState([])

  const categories = [
    'all', 'organic', 'pest', 'irrigation', 'soil', 'harvest', 'equipment', 'market'
  ]

  const videoGuides = [
    {
      id: 1,
      title: 'Organic Farming Techniques for Beginners',
      category: 'organic',
      duration: '15:30',
      instructor: 'Dr. Rajesh Kumar',
      views: '15.2K',
      likes: '1.2K',
      thumbnail: '/api/placeholder/320/180',
      description: 'Learn the basics of organic farming and sustainable practices.',
      level: 'Beginner',
      date: '2024-01-15'
    },
    {
      id: 2,
      title: 'Integrated Pest Management Strategies',
      category: 'pest',
      duration: '22:45',
      instructor: 'Dr. Priya Singh',
      views: '28.7K',
      likes: '2.1K',
      thumbnail: '/api/placeholder/320/180',
      description: 'Effective pest control methods without harmful chemicals.',
      level: 'Intermediate',
      date: '2024-01-10'
    },
    {
      id: 3,
      title: 'Modern Drip Irrigation Systems',
      category: 'irrigation',
      duration: '18:20',
      instructor: 'Eng. Amit Sharma',
      views: '12.4K',
      likes: '890',
      thumbnail: '/api/placeholder/320/180',
      description: 'Setup and maintain efficient drip irrigation for your farm.',
      level: 'Intermediate',
      date: '2024-01-08'
    },
    {
      id: 4,
      title: 'Soil Health and Nutrient Management',
      category: 'soil',
      duration: '25:15',
      instructor: 'Dr. Rajesh Kumar',
      views: '19.8K',
      likes: '1.5K',
      thumbnail: '/api/placeholder/320/180',
      description: 'Understand soil testing and balanced nutrient application.',
      level: 'Advanced',
      date: '2024-01-05'
    },
    {
      id: 5,
      title: 'Harvesting and Post-Harvest Techniques',
      category: 'harvest',
      duration: '20:30',
      instructor: 'Dr. Sunita Patel',
      views: '14.3K',
      likes: '1.1K',
      thumbnail: '/api/placeholder/320/180',
      description: 'Maximize yield and quality through proper harvesting methods.',
      level: 'Intermediate',
      date: '2024-01-03'
    },
    {
      id: 6,
      title: 'Tractor Maintenance Guide',
      category: 'equipment',
      duration: '16:45',
      instructor: 'Eng. Amit Sharma',
      views: '8.9K',
      likes: '650',
      thumbnail: '/api/placeholder/320/180',
      description: 'Regular maintenance tips for agricultural machinery.',
      level: 'Beginner',
      date: '2024-01-01'
    }
  ]

  const filteredVideos = videoGuides.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || video.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const toggleBookmark = (videoId) => {
    if (bookmarkedVideos.includes(videoId)) {
      setBookmarkedVideos(bookmarkedVideos.filter(id => id !== videoId))
    } else {
      setBookmarkedVideos([...bookmarkedVideos, videoId])
    }
  }

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'text-green-600 bg-green-100'
      case 'Intermediate': return 'text-blue-600 bg-blue-100'
      case 'Advanced': return 'text-purple-600 bg-purple-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Video Guides</h1>
        <p className="text-gray-600 mb-6">
          Learn from expert farmers and agricultural specialists through comprehensive video tutorials.
        </p>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search video guides..."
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

          <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
            <span className="text-sm text-gray-600">{bookmarkedVideos.length} bookmarked</span>
            <Bookmark className="h-5 w-5 text-yellow-500" />
          </div>
        </div>

        {/* Featured Video */}
        <div className="bg-gray-900 rounded-lg mb-8 overflow-hidden">
          <div className="aspect-w-16 aspect-h-9 bg-gray-800 flex items-center justify-center">
            <div className="text-center text-white">
              <Play className="h-16 w-16 mx-auto mb-2 opacity-75" />
              <p className="text-lg">Featured Video Preview</p>
              <p className="text-sm text-gray-400">Organic Farming Masterclass</p>
            </div>
          </div>
          <div className="p-4">
            <h2 className="text-xl font-semibold text-white mb-2">Featured: Complete Organic Farming Guide</h2>
            <p className="text-gray-300">Learn everything about organic farming from soil preparation to market.</p>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map(video => (
            <div key={video.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
              {/* Video Thumbnail */}
              <div className="relative">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <Play className="h-12 w-12 mx-auto mb-2" />
                    <p>Video Thumbnail</p>
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                  {video.duration}
                </div>
                <button
                  onClick={() => toggleBookmark(video.id)}
                  className="absolute top-2 right-2 bg-white bg-opacity-90 p-1 rounded-full hover:bg-opacity-100 transition-all"
                >
                  <Bookmark 
                    className={`h-5 w-5 ${
                      bookmarkedVideos.includes(video.id) 
                        ? 'text-yellow-500 fill-yellow-500' 
                        : 'text-gray-600'
                    }`} 
                  />
                </button>
                <span className={`absolute top-2 left-2 px-2 py-1 rounded text-xs font-medium ${getLevelColor(video.level)}`}>
                  {video.level}
                </span>
              </div>

              {/* Video Info */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{video.title}</h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{video.description}</p>
                
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <User className="h-4 w-4 mr-1" />
                  <span className="mr-4">{video.instructor}</span>
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{video.date}</span>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Play className="h-4 w-4 mr-1" />
                      <span>{video.views}</span>
                    </div>
                    <div className="flex items-center">
                      <ThumbsUp className="h-4 w-4 mr-1" />
                      <span>{video.likes}</span>
                    </div>
                  </div>
                  
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors flex items-center">
                    <Play className="h-4 w-4 mr-1" />
                    Watch
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredVideos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No videos found matching your criteria.</p>
          </div>
        )}

        {/* Learning Paths */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-6">Learning Paths</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Beginner Farmer', courses: 8, duration: '6 weeks' },
              { title: 'Organic Farming', courses: 12, duration: '8 weeks' },
              { title: 'Commercial Farming', courses: 10, duration: '10 weeks' },
              { title: 'Soil Specialist', courses: 6, duration: '4 weeks' }
            ].map((path, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-4 border border-green-200">
                <h3 className="font-semibold text-gray-900 mb-2">{path.title}</h3>
                <div className="text-sm text-gray-600">
                  <div>{path.courses} courses</div>
                  <div>{path.duration}</div>
                </div>
                <button className="w-full mt-3 bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                  Start Path
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoGuides
