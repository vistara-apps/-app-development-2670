import React from 'react'
import { Clock, Users } from 'lucide-react'
import { useCulinary } from '../context/CulinaryContext'

function RecipeCard({ recipe }) {
  const { selectRecipe } = useCulinary()

  return (
    <button
      onClick={() => selectRecipe(recipe)}
      className="w-full bg-white rounded-xl border border-gray-200 p-4 text-left hover:shadow-md transition-all duration-200 active:scale-98"
    >
      <h3 className="font-medium text-gray-900 mb-2">
        {recipe.name}
      </h3>
      
      <p className="text-sm text-gray-600 mb-3">
        {recipe.description}
      </p>
      
      <div className="flex items-center space-x-4 text-xs text-gray-500">
        <div className="flex items-center space-x-1">
          <Clock className="w-3 h-3" />
          <span>15 min</span>
        </div>
        <div className="flex items-center space-x-1">
          <Users className="w-3 h-3" />
          <span>2-4 servings</span>
        </div>
        <div className="flex items-center space-x-1">
          <span>•</span>
          <span>{recipe.ingredients.length} ingredients</span>
        </div>
      </div>
    </button>
  )
}

export default RecipeCard