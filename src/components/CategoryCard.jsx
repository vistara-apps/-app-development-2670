import React from 'react'
import { ChevronRight } from 'lucide-react'
import { useCulinary } from '../context/CulinaryContext'

function CategoryCard({ category }) {
  const { selectCategory } = useCulinary()

  return (
    <button
      onClick={() => selectCategory(category.id)}
      className="w-full bg-white rounded-xl border border-gray-200 p-4 flex items-center space-x-4 hover:shadow-md transition-all duration-200 active:scale-98"
    >
      <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center text-2xl`}>
        {category.icon}
      </div>
      
      <div className="flex-1 text-left">
        <h3 className="font-medium text-gray-900">
          {category.name}
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          {category.recipes.length} recipes
        </p>
      </div>
      
      <ChevronRight className="w-5 h-5 text-gray-400" />
    </button>
  )
}

export default CategoryCard