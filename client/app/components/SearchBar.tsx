'use client';

import React, { useState } from 'react';

interface SearchBarProps {
  onSearch: (term: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleClear = () => {
    setSearchTerm('');
    onSearch('');
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-10">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
            <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
        <input
          type="text"
          placeholder="Search employees by name, email, or position..."
          value={searchTerm}
          onChange={handleChange}
          className="block w-full pl-20 pr-16 py-5 text-lg border-2 border-gray-200 rounded-3xl shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500 bg-white/90 dark:bg-gray-800/90 dark:border-gray-600 dark:text-white dark:placeholder-gray-400 dark:focus:ring-blue-400 dark:focus:border-blue-400 transition-all duration-300 backdrop-blur-sm"
        />
        {searchTerm && (
          <button
            className="absolute inset-y-0 right-0 pr-6 flex items-center hover:bg-red-50 dark:hover:bg-red-900/20 rounded-r-3xl transition-all duration-200"
            onClick={handleClear}
            aria-label="Clear search"
          >
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-2xl flex items-center justify-center shadow-md">
              <svg className="h-5 w-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </button>
        )}
        {!searchTerm && (
          <div className="absolute inset-y-0 right-0 pr-6 flex items-center pointer-events-none">
            <kbd className="inline-flex items-center px-3 py-2 text-xs font-bold text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-300 rounded-xl shadow-sm">
              ⌘K
            </kbd>
          </div>
        )}
      </div>
      {searchTerm && (
        <div className="mt-4 text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-3 rounded-2xl border border-blue-200/50 dark:border-blue-800/50">
          <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Searching for &ldquo;<span className="font-semibold text-blue-700 dark:text-blue-300">{searchTerm}</span>&rdquo;
        </div>
      )}
    </div>
  );
};

export default SearchBar;