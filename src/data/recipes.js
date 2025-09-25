export const recipeCategories = [
  {
    id: 'mediterranean',
    emoji: '🍎',
    title: 'Mediterranean Twist',
    description: 'Fresh, healthy Mediterranean-inspired remixes',
    recipes: [
      {
        id: 'med-pasta',
        title: 'Mediterranean Pasta Remix',
        description: 'Classic pasta with olives, feta, and fresh herbs',
        ingredients: ['Pasta', 'Feta cheese', 'Olives', 'Cherry tomatoes', 'Olive oil', 'Fresh basil'],
        instructions: [
          'Cook pasta according to package directions',
          'Toss with olive oil, olives, and cherry tomatoes',
          'Top with crumbled feta and fresh basil',
          'Serve immediately'
        ],
        cookTime: '20 minutes',
        servings: 4
      },
      {
        id: 'greek-salad-wrap',
        title: 'Greek Salad Wrap Remix',
        description: 'Traditional Greek salad in a convenient wrap',
        ingredients: ['Tortilla wraps', 'Cucumber', 'Tomatoes', 'Red onion', 'Feta', 'Olives', 'Greek yogurt'],
        instructions: [
          'Dice cucumber, tomatoes, and red onion',
          'Mix with crumbled feta and olives',
          'Spread Greek yogurt on tortilla',
          'Add filling and wrap tightly'
        ],
        cookTime: '10 minutes',
        servings: 2
      }
    ]
  },
  {
    id: 'vegetarian',
    emoji: '🥬',
    title: 'Vegetarian Swaps',
    description: 'Plant-based alternatives to classic dishes',
    recipes: [
      {
        id: 'veggie-burger',
        title: 'Ultimate Veggie Burger',
        description: 'Hearty black bean and quinoa burger',
        ingredients: ['Black beans', 'Quinoa', 'Breadcrumbs', 'Onion', 'Garlic', 'Spices', 'Burger buns'],
        instructions: [
          'Mash black beans and mix with cooked quinoa',
          'Add diced onion, garlic, and spices',
          'Form into patties and cook until crispy',
          'Serve on buns with your favorite toppings'
        ],
        cookTime: '25 minutes',
        servings: 4
      },
      {
        id: 'cauliflower-tacos',
        title: 'Spicy Cauliflower Tacos',
        description: 'Roasted cauliflower with bold Mexican flavors',
        ingredients: ['Cauliflower', 'Tortillas', 'Cumin', 'Paprika', 'Lime', 'Cilantro', 'Avocado'],
        instructions: [
          'Roast cauliflower with cumin and paprika',
          'Warm tortillas',
          'Fill with cauliflower, avocado, and cilantro',
          'Squeeze lime over tacos before serving'
        ],
        cookTime: '30 minutes',
        servings: 3
      }
    ]
  },
  {
    id: 'comfort',
    emoji: '🍯',
    title: 'Comfort Swaps',
    description: 'Healthier versions of comfort food classics',
    recipes: [
      {
        id: 'cauliflower-mac',
        title: 'Cauliflower Mac & Cheese',
        description: 'Creamy mac and cheese with hidden veggies',
        ingredients: ['Pasta', 'Cauliflower', 'Cheese', 'Milk', 'Butter', 'Flour', 'Breadcrumbs'],
        instructions: [
          'Steam cauliflower until tender, then puree',
          'Make cheese sauce with butter, flour, and milk',
          'Mix cauliflower puree into cheese sauce',
          'Toss with cooked pasta and top with breadcrumbs'
        ],
        cookTime: '35 minutes',
        servings: 6
      },
      {
        id: 'sweet-potato-fries',
        title: 'Crispy Sweet Potato Fries',
        description: 'Baked sweet potato fries with herbs',
        ingredients: ['Sweet potatoes', 'Olive oil', 'Rosemary', 'Thyme', 'Salt', 'Pepper'],
        instructions: [
          'Cut sweet potatoes into fry shapes',
          'Toss with olive oil and herbs',
          'Bake at 425°F until crispy',
          'Season with salt and pepper'
        ],
        cookTime: '30 minutes',
        servings: 4
      }
    ]
  },
  {
    id: 'global',
    emoji: '🌶️',
    title: 'Global Fusion',
    description: 'International flavors with creative twists',
    recipes: [
      {
        id: 'korean-bowl',
        title: 'Korean BBQ Bowl Remix',
        description: 'Deconstructed Korean BBQ in a healthy bowl',
        ingredients: ['Rice', 'Tofu or beef', 'Kimchi', 'Vegetables', 'Soy sauce', 'Sesame oil', 'Gochujang'],
        instructions: [
          'Cook rice and set aside',
          'Marinate and cook protein with Korean seasonings',
          'Arrange rice, protein, kimchi, and vegetables in bowl',
          'Drizzle with sauce and sesame oil'
        ],
        cookTime: '25 minutes',
        servings: 2
      },
      {
        id: 'indian-curry-wrap',
        title: 'Indian Curry Wrap',
        description: 'Curry flavors in a portable wrap format',
        ingredients: ['Naan or tortilla', 'Chickpeas', 'Curry powder', 'Coconut milk', 'Spinach', 'Rice'],
        instructions: [
          'Simmer chickpeas in curry powder and coconut milk',
          'Add spinach until wilted',
          'Warm naan or tortilla',
          'Fill with curry mixture and rice'
        ],
        cookTime: '20 minutes',
        servings: 2
      }
    ]
  }
];