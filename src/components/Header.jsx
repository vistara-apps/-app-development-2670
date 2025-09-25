import React from 'react';
import { ChefHat } from 'lucide-react';

const Header = ({ onBack, title }) => {
  return (
    <header className="bg-white border-b border-gray-100 px-4 py-6 sm:px-6">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 -ml-2 text-gray-600 hover:text-gray-900 active:scale-95 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          
          <div className={`flex items-center ${onBack ? '' : 'flex-col text-center'}`}>
            {!onBack && (
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-3">
                <ChefHat className="w-8 h-8 text-indigo-600" />
              </div>
            )}
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                {title || 'Culinary Remix'}
              </h1>
              {!onBack && (
                <p className="text-sm text-gray-600 mt-1">Simplified Remixes</p>
              )}
            </div>
          </div>
          
          {onBack && <div className="w-10"></div>}
        </div>
      </div>
    </header>
  );
};

export default Header;