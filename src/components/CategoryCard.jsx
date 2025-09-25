import React from 'react';

const CategoryCard = ({ category, onClick }) => {
  return (
    <button
      onClick={() => onClick(category)}
      className="category-card w-full text-left"
    >
      <div className="flex items-center space-x-4">
        <div className="text-3xl">{category.emoji}</div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {category.title}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            {category.description}
          </p>
        </div>
        <div className="text-gray-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </button>
  );
};

export default CategoryCard;