import React from 'react'
import Header from './components/Header'
import CategoryList from './components/CategoryList'
import RecipeView from './components/RecipeView'
import { CulinaryProvider, useCulinary } from './context/CulinaryContext'

function AppContent() {
  const { selectedCategory, selectedRecipe } = useCulinary()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Frame */}
      <div className="max-w-sm mx-auto bg-white min-h-screen shadow-xl">
        <Header />
        {selectedRecipe ? (
          <RecipeView />
        ) : (
          <CategoryList />
        )}
      </div>
    </div>
  )
}

function App() {
  return (
    <CulinaryProvider>
      <AppContent />
    </CulinaryProvider>
  )
}

export default App