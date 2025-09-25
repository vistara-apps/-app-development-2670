import React, { useState } from 'react';
import Header from './components/Header';
import CategoryCard from './components/CategoryCard';
import RecipeCard from './components/RecipeCard';
import RecipeDetail from './components/RecipeDetail';
import { recipeCategories } from './data/recipes';

function App() {
  const [currentView, setCurrentView] = useState('categories');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCurrentView('recipes');
  };

  const handleRecipeSelect = (recipe) => {
    setSelectedRecipe(recipe);
    setCurrentView('recipe-detail');
  };

  const handleBack = () => {
    if (currentView === 'recipe-detail') {
      setCurrentView('recipes');
      setSelectedRecipe(null);
    } else if (currentView === 'recipes') {
      setCurrentView('categories');
      setSelectedCategory(null);
    }
  };

  const getHeaderTitle = () => {
    if (currentView === 'recipe-detail') {
      return selectedRecipe?.title;
    } else if (currentView === 'recipes') {
      return selectedCategory?.title;
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onBack={currentView !== 'categories' ? handleBack : null}
        title={getHeaderTitle()}
      />
      
      <main className="pb-8">
        {currentView === 'categories' && (
          <div className="px-4 py-6 sm:px-6">
            <div className="max-w-md mx-auto space-y-4">
              {recipeCategories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onClick={handleCategorySelect}
                />
              ))}
            </div>
          </div>
        )}

        {currentView === 'recipes' && selectedCategory && (
          <div className="px-4 py-6 sm:px-6">
            <div className="max-w-md mx-auto space-y-4">
              {selectedCategory.recipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onClick={handleRecipeSelect}
                />
              ))}
            </div>
          </div>
        )}

        {currentView === 'recipe-detail' && selectedRecipe && (
          <RecipeDetail recipe={selectedRecipe} />
        )}
      </main>
    </div>
  );
}

export default App;