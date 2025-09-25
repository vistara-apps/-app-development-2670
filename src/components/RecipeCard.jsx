import React from 'react';
import { Clock, Users } from 'lucide-react';

const RecipeCard = ({ recipe, onClick }) => {
  return (
    <button
      onClick={() => onClick(recipe)}
      className="recipe-card w-full text-left"
    >
      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {recipe.title}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            {recipe.description}
          </p>
        </div>
        
        <div className="flex items-center space-x-4 text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{recipe.cookTime}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{recipe.servings} servings</span>
          </div>
        </div>
      </div>
    </button>
  );
};

export default RecipeCard;