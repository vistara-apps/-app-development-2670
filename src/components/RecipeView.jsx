import React, { useState } from 'react'
import { Clock, Users, ChefHat } from 'lucide-react'
import { useCulinary } from '../context/CulinaryContext'

function RecipeView() {
  const { selectedRecipe } = useCulinary()
  const [activeTab, setActiveTab] = useState('ingredients')

  if (!selectedRecipe) return null

  return (
    <div className="bg-white">
      {/* Recipe Header */}
      <div className="px-4 py-6 border-b border-gray-200">
        <div className="mb-4">
          <h1 className="text-xl font-bold text-gray-900 mb-2">
            {selectedRecipe.name}
          </h1>
          <p className="text-gray-600">
            {selectedRecipe.description}
          </p>
        </div>
        
        <div className="flex items-center space-x-6 text-sm text-gray-500">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>15 min</span>
          </div>
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4" />
            <span>2-4 servings</span>
          </div>
          <div className="flex items-center space-x-2">
            <ChefHat className="w-4 h-4" />
            <span>Easy</span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('ingredients')}
          className={`flex-1 py-3 px-4 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'ingredients'
              ? 'border-primary-500 text-primary-600'
              : 'border-transparent text-gray-500'
          }`}
        >
          Ingredients ({selectedRecipe.ingredients.length})
        </button>
        <button
          onClick={() => setActiveTab('instructions')}
          className={`flex-1 py-3 px-4 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'instructions'
              ? 'border-primary-500 text-primary-600'
              : 'border-transparent text-gray-500'
          }`}
        >
          Instructions ({selectedRecipe.instructions.length})
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-4">
        {activeTab === 'ingredients' && (
          <div className="space-y-3">
            {selectedRecipe.ingredients.map((ingredient, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-xs font-medium">
                  {index + 1}
                </div>
                <span className="text-gray-900">{ingredient}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'instructions' && (
          <div className="space-y-4">
            {selectedRecipe.instructions.map((instruction, index) => (
              <div key={index} className="flex space-x-4">
                <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 mt-1">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 leading-relaxed">{instruction}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Action Button */}
      <div className="p-4 border-t border-gray-200">
        <button className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors">
          Start Cooking
        </button>
      </div>
    </div>
  )
}

export default RecipeView