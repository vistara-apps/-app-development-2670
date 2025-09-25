import React from 'react'
import { useCulinary } from '../context/CulinaryContext'
import CategoryCard from './CategoryCard'
import RecipeCard from './RecipeCard'

function CategoryList() {
  const { 
    selectedCategory, 
    filteredCategories, 
    filteredRecipes 
  } = useCulinary()

  if (selectedCategory) {
    return (
      <div className="p-4 space-y-3">
        <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
          Recipes ({filteredRecipes.length})
        </h2>
        {filteredRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    )
  }

  return (
    <div className="p-4 space-y-3">
      <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
        Categories ({filteredCategories.length})
      </h2>
      {filteredCategories.map((category) => (
        <CategoryCard key={category.id} category={category} />
      ))}
    </div>
  )
}

export default CategoryList