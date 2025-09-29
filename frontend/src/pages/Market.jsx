import React, { useState, useEffect } from 'react'
import { Search, Filter, ArrowUpDown, ShoppingCart, Star, MapPin } from 'lucide-react'

const Market = () => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')

  const categories = [
    'all', 'vegetables', 'fruits', 'grains', 'spices', 'equipment', 'seeds'
  ]

  const mockProducts = [
    {
      id: 1,
      name: 'Organic Tomatoes',
      category: 'vegetables',
      price: 45,
      unit: 'kg',
      seller: 'Green Valley Farms',
      location: 'Pune, Maharashtra',
      rating: 4.5,
      image: '/api/placeholder/200/150',
      inStock: true,
      minOrder: 5
    },
    {
      id: 2,
      name: 'Basmati Rice',
      category: 'grains',
      price: 3200,
      unit: 'quintal',
      seller: 'Rice Masters',
      location: 'Amritsar, Punjab',
      rating: 4.8,
      image: '/api/placeholder/200/150',
      inStock: true,
      minOrder: 1
    },
    {
      id: 3,
      name: 'Alphonso Mangoes',
      category: 'fruits',
      price: 120,
      unit: 'kg',
      seller: 'Mango Paradise',
      location: 'Ratnagiri, Maharashtra',
      rating: 4.9,
      image: '/api/placeholder/200/150',
      inStock: false,
      minOrder: 10
    },
    {
      id: 4,
      name: 'Organic Wheat',
      category: 'grains',
      price: 2200,
      unit: 'quintal',
      seller: 'Wheat Fields',
      location: 'Indore, Madhya Pradesh',
      rating: 4.6,
      image: '/api/placeholder/200/150',
      inStock: true,
      minOrder: 2
    },
    {
      id: 5,
      name: 'Tractor Sprayer',
      category: 'equipment',
      price: 15000,
      unit: 'piece',
      seller: 'Agri Tools Co.',
      location: 'Chennai, Tamil Nadu',
      rating: 4.3,
      image: '/api/placeholder/200/150',
      inStock: true,
      minOrder: 1
    },
    {
      id: 6,
      name: 'Hybrid Tomato Seeds',
      category: 'seeds',
      price: 350,
      unit: 'packet',
      seller: 'Seed Solutions',
      location: 'Bangalore, Karnataka',
      rating: 4.7,
      image: '/api/placeholder/200/150',
      inStock: true,
      minOrder: 5
    }
  ]

  useEffect(() => {
    setProducts(mockProducts)
    setFilteredProducts(mockProducts)
  }, [])

  useEffect(() => {
    let filtered = products.filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.seller.toLowerCase().includes(searchTerm.toLowerCase())
    )

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price
        case 'name':
          return a.name.localeCompare(b.name)
        case 'rating':
          return b.rating - a.rating
        default:
          return 0
      }
    })

    setFilteredProducts(filtered)
  }, [searchTerm, selectedCategory, sortBy, products])

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Marketplace</h1>
        <p className="text-gray-600 mb-6">
          Buy and sell agricultural products directly from farmers and suppliers.
        </p>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search products, sellers..."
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
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="name">Sort by Name</option>
            <option value="price">Sort by Price</option>
            <option value="rating">Sort by Rating</option>
          </select>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
                <span className="text-gray-500">Product Image</span>
              </div>
              
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg text-gray-900">{product.name}</h3>
                  <span className="text-sm text-gray-500 capitalize">{product.category}</span>
                </div>
                
                <div className="flex items-center mb-2">
                  <MapPin className="h-4 w-4 text-gray-400 mr-1" />
                  <span className="text-sm text-gray-600">{product.location}</span>
                </div>
                
                <div className="flex items-center mb-3">
                  <Star className="h-4 w-4 text-yellow-400 mr-1" />
                  <span className="text-sm text-gray-600">{product.rating}</span>
                  <span className="text-sm text-gray-500 ml-2">by {product.seller}</span>
                </div>

                <div className="flex justify-between items-center mb-3">
                  <div>
                    <span className="text-2xl font-bold text-green-600">₹{product.price}</span>
                    <span className="text-gray-500 text-sm ml-1">/{product.unit}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    product.inStock 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Min. order: {product.minOrder} {product.unit}</span>
                  <button 
                    disabled={!product.inStock}
                    className={`flex items-center px-4 py-2 rounded-lg font-medium ${
                      product.inStock
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Market
