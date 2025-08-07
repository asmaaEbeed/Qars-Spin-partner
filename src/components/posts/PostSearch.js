import React, { useState } from 'react';

const PostSearch = ({ 
  onSearch, 
  onFilterChange, 
  onSortChange,
  onYearChange,
  filters 
}) => {
  const [searchTerm, setSearchTerm] = useState(filters.searchTerm || '');
  const [searchBy, setSearchBy] = useState(filters.searchBy || 'ownerMobile');
  const [category, setCategory] = useState(filters.category || '');
  const [status, setStatus] = useState(filters.status || '');
  const [sortBy, setSortBy] = useState(filters.sortBy || 'newest');
  const [year, setYear] = useState(filters.year || '');
  const [pinToTop, setPinToTop] = useState(filters.pinToTop || false);

  const handleFilter = () => {
    onFilterChange({
      searchBy,
      searchTerm,
      category,
      status,
      year,
      pinToTop
    });
  };

  const handleSort = (sortType) => {
    setSortBy(sortType);
    onSortChange(sortType);
  };

  const handleYearSelect = (selectedYear) => {
    setYear(selectedYear);
    onYearChange(selectedYear);
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 75 }, (_, i) => currentYear - i);

  const searchOptions = [
    { value: 'ownerMobile', label: 'Owner Mobile Number' },
    { value: 'postCode', label: 'Post Code' },
  ];

  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
      <div className="space-y-3">
        {/* Search Section */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-secondary-700 mb-1">Search By</label>
            <select
              value={searchBy}
              onChange={(e) => setSearchBy(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs border border-secondary-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-transparent transition-all duration-200 bg-white/80"
            >
              {searchOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary-700 mb-1">Search Term</label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs border border-secondary-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-transparent transition-all duration-200 bg-white/80"
              placeholder="Enter search term"
            />
          </div>
        </div>

        {/* Filters Section */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-secondary-700 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs border border-secondary-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-transparent transition-all duration-200 bg-white/80"
            >
              <option value="">All Categories</option>
              <option value="Sports Cars">Sports Cars</option>
              <option value="Sedans">Sedans</option>
              <option value="SUVs">SUVs</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary-700 mb-1">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs border border-secondary-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-transparent transition-all duration-200 bg-white/80"
            >
              <option value="">All Statuses</option>
              <option value="Draft">Draft</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary-700 mb-1">Year</label>
            <select
              value={year}
              onChange={(e) => handleYearSelect(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs border border-secondary-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-transparent transition-all duration-200 bg-white/80"
            >
              <option value="">All Years</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Sort Section */}
        <div>
          <label className="block text-xs font-medium text-secondary-700 mb-1">Sort By</label>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => handleSort('newest')}
              className={`px-2 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                sortBy === 'newest'
                  ? 'bg-primary-500 text-white shadow-sm'
                  : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
              }`}
            >
              Newest
            </button>
            <button
              type="button"
              onClick={() => handleSort('oldest')}
              className={`px-2 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                sortBy === 'oldest'
                  ? 'bg-primary-500 text-white shadow-sm'
                  : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
              }`}
            >
              Oldest
            </button>
          </div>
        </div>

        {/* Pin Option */}
        <div>
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={pinToTop}
              onChange={(e) => setPinToTop(e.target.checked)}
              className="w-3 h-3 text-primary-600 bg-white border-secondary-300 rounded focus:ring-primary-500 focus:ring-1"
            />
            <span className="ml-2 text-xs text-secondary-700">Show pinned only</span>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-2">
          <button
            type="button"
            onClick={handleFilter}
            className="w-full px-3 py-2 text-xs font-medium text-white bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Apply Filters
          </button>
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              setSearchBy('ownerMobile');
              setCategory('');
              setStatus('');
              setYear('');
              setPinToTop(false);
              onFilterChange({
                searchBy: 'ownerMobile',
                searchTerm: '',
                category: '',
                status: '',
                year: '',
                pinToTop: false
              });
            }}
            className="w-full px-3 py-2 text-xs font-medium text-secondary-600 bg-secondary-100 hover:bg-secondary-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary-500 transition-all duration-200"
          >
            Clear
          </button>
        </div>
      </div>
    </form>
  );
};

export default PostSearch;