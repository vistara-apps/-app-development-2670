import React from 'react'
import { Search, ArrowLeft, ChefHat } from 'lucide-react'
import { useCulinary } from '../context/CulinaryContext'

function Header() {
  const { 
    selectedCategory, 
    selectedRecipe, 
    searchTerm, 
    setSearchTerm, 
    goBack 
  } = useCulinary()

  const showBackButton = selectedCategory || selectedRecipe
  const title = selectedRecipe 
    ? selectedRecipe.name 
    : selectedCategory 
      ? selectedCategory.name 
      : 'Culinary Portal'

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3">
      {/* Status Bar */}
      <div className="flex justify-between items-center text-xs font-medium text-gray-900 mb-3">
        <span>9:41</span>
        <div className="flex items-center space-x-1">
          <div className="w-4 h-2 border border-gray-400 rounded-sm">
            <div className="w-3 h-1 bg-gray-900 rounded-sm m-0.5"></div>
          </div>
          <span>100%</span>
        </div>
      </div>

      {/* Header Content */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          {showBackButton ? (
            <button 
              onClick={goBack}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
          ) : (
            <div className="p-2">
              <ChefHat className="w-8 h-8 text-primary-600" />
            </div>
          )}
          <h1 className="text-lg font-semibold text-gray-900 truncate">
            {title}
          </h1>
        </div>
      </div>

      {/* Search Bar */}
      {!selectedRecipe && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder={selectedCategory ? "Search recipes..." : "Search categories..."}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
          />
        </div>
      )}
    </div>
  )
}

export default Header