import React, { createContext, useContext, useState } from 'react'

const CulinaryContext = createContext()

export const culinaryData = {
  categories: [
    {
      id: 'mediterranean',
      name: 'Mediterranean Fruits',
      icon: '🍑',
      color: 'bg-orange-100 text-orange-600',
      recipes: [
        {
          id: 1,
          name: 'Greek Fig Salad',
          description: 'Fresh figs with honey and feta cheese',
          ingredients: ['Fresh figs', 'Feta cheese', 'Honey', 'Arugula'],
          instructions: ['Slice figs', 'Crumble feta', 'Drizzle honey', 'Serve with arugula']
        },
        {
          id: 2,
          name: 'Mediterranean Orange Bowl',
          description: 'Citrus bowl with nuts and mint',
          ingredients: ['Oranges', 'Almonds', 'Fresh mint', 'Olive oil'],
          instructions: ['Segment oranges', 'Toast almonds', 'Mix with mint', 'Drizzle olive oil']
        }
      ]
    },
    {
      id: 'vegetarian',
      name: 'Vegetarian Treats',
      icon: '🥗',
      color: 'bg-green-100 text-green-600',
      recipes: [
        {
          id: 3,
          name: 'Rainbow Buddha Bowl',
          description: 'Colorful vegetarian bowl with quinoa',
          ingredients: ['Quinoa', 'Bell peppers', 'Carrots', 'Chickpeas', 'Tahini'],
          instructions: ['Cook quinoa', 'Roast vegetables', 'Prepare tahini dressing', 'Assemble bowl']
        },
        {
          id: 4,
          name: 'Stuffed Avocado',
          description: 'Avocado stuffed with quinoa and vegetables',
          ingredients: ['Avocados', 'Quinoa', 'Cherry tomatoes', 'Red onion'],
          instructions: ['Halve avocados', 'Cook quinoa', 'Mix vegetables', 'Stuff and serve']
        }
      ]
    },
    {
      id: 'cocktail',
      name: 'Cocktail Snacks',
      icon: '🍸',
      color: 'bg-purple-100 text-purple-600',
      recipes: [
        {
          id: 5,
          name: 'Olive Tapenade Bites',
          description: 'Mediterranean olive spread on crackers',
          ingredients: ['Black olives', 'Capers', 'Garlic', 'Crackers'],
          instructions: ['Blend olives and capers', 'Add garlic', 'Spread on crackers', 'Garnish']
        },
        {
          id: 6,
          name: 'Stuffed Mushrooms',
          description: 'Mushrooms filled with herbs and cheese',
          ingredients: ['Button mushrooms', 'Cream cheese', 'Herbs', 'Breadcrumbs'],
          instructions: ['Remove mushroom stems', 'Mix filling', 'Stuff mushrooms', 'Bake until golden']
        }
      ]
    },
    {
      id: 'global',
      name: 'Global Fusion',
      icon: '🌍',
      color: 'bg-blue-100 text-blue-600',
      recipes: [
        {
          id: 7,
          name: 'Asian Fusion Tacos',
          description: 'Korean-Mexican fusion tacos',
          ingredients: ['Corn tortillas', 'Kimchi', 'Bulgogi beef', 'Cilantro'],
          instructions: ['Warm tortillas', 'Heat bulgogi', 'Add kimchi', 'Garnish with cilantro']
        },
        {
          id: 8,
          name: 'Mediterranean Sushi',
          description: 'Sushi with Mediterranean ingredients',
          ingredients: ['Nori sheets', 'Sushi rice', 'Olives', 'Sun-dried tomatoes'],
          instructions: ['Prepare sushi rice', 'Layer ingredients on nori', 'Roll carefully', 'Slice and serve']
        }
      ]
    }
  ]
}

export function CulinaryProvider({ children }) {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const selectCategory = (categoryId) => {
    const category = culinaryData.categories.find(cat => cat.id === categoryId)
    setSelectedCategory(category)
    setSelectedRecipe(null)
  }

  const selectRecipe = (recipe) => {
    setSelectedRecipe(recipe)
  }

  const goBack = () => {
    if (selectedRecipe) {
      setSelectedRecipe(null)
    } else {
      setSelectedCategory(null)
    }
  }

  const filteredCategories = culinaryData.categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredRecipes = selectedCategory?.recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recipe.description.toLowerCase().includes(searchTerm.toLowerCase())
  ) || []

  return (
    <CulinaryContext.Provider value={{
      selectedCategory,
      selectedRecipe,
      searchTerm,
      setSearchTerm,
      selectCategory,
      selectRecipe,
      goBack,
      filteredCategories,
      filteredRecipes,
      allCategories: culinaryData.categories
    }}>
      {children}
    </CulinaryContext.Provider>
  )
}

export function useCulinary() {
  const context = useContext(CulinaryContext)
  if (!context) {
    throw new Error('useCulinary must be used within a CulinaryProvider')
  }
  return context
}