import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getFilterOptions } from '../services/salesService';

export default function FilterPanel() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filterOptions, setFilterOptions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(true);

  // Get current filter values from URL
  const getCurrentFilters = () => ({
    region: searchParams.getAll('region'),
    gender: searchParams.getAll('gender'),
    ageMin: searchParams.get('ageMin') || '',
    ageMax: searchParams.get('ageMax') || '',
    category: searchParams.getAll('category'),
    tags: searchParams.getAll('tags'),
    paymentMethod: searchParams.getAll('paymentMethod'),
    dateStart: searchParams.get('dateStart') || '',
    dateEnd: searchParams.get('dateEnd') || '',
  });

  const [filters, setFilters] = useState(getCurrentFilters());

  useEffect(() => {
    setFilters(getCurrentFilters());
  }, [searchParams]);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const result = await getFilterOptions();
        setFilterOptions(result.data);
      } catch (error) {
        console.error('Error fetching filter options:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOptions();
  }, []);

  const handleMultiSelectChange = (filterKey, value) => {
    const currentValues = filters[filterKey] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    
    updateFilter(filterKey, newValues);
  };

  const handleRangeChange = (filterKey, value) => {
    updateFilter(filterKey, value);
  };

  const updateFilter = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    const newParams = new URLSearchParams(searchParams);
    
    // Remove existing values for this filter
    if (Array.isArray(value)) {
      newParams.delete(key);
      value.forEach(v => newParams.append(key, v));
    } else {
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    }
    
    // Reset to page 1 when filters change
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const clearAllFilters = () => {
    const newParams = new URLSearchParams();
    // Preserve search and sort
    if (searchParams.get('search')) {
      newParams.set('search', searchParams.get('search'));
    }
    if (searchParams.get('sort')) {
      newParams.set('sort', searchParams.get('sort'));
    }
    setSearchParams(newParams);
  };

  const hasActiveFilters = () => {
    return filters.region.length > 0 ||
           filters.gender.length > 0 ||
           filters.ageMin ||
           filters.ageMax ||
           filters.category.length > 0 ||
           filters.tags.length > 0 ||
           filters.paymentMethod.length > 0 ||
           filters.dateStart ||
           filters.dateEnd;
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-4">
        <p className="text-gray-500">Loading filter options...</p>
      </div>
    );
  }

  if (!filterOptions) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Filters</h2>
        <div className="flex items-center gap-2">
          {hasActiveFilters() && (
            <button
              onClick={clearAllFilters}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Clear All
            </button>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-600 hover:text-gray-800"
          >
            {isOpen ? '−' : '+'}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="space-y-6">
          {/* Customer Region */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Customer Region
            </label>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {filterOptions.regions.map(region => (
                <label key={region} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.region.includes(region)}
                    onChange={() => handleMultiSelectChange('region', region)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{region}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gender
            </label>
            <div className="space-y-2">
              {filterOptions.genders.map(gender => (
                <label key={gender} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.gender.includes(gender)}
                    onChange={() => handleMultiSelectChange('gender', gender)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{gender}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Age Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Age Range
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                value={filters.ageMin}
                onChange={(e) => handleRangeChange('ageMin', e.target.value)}
                min={filterOptions.ageRange.min}
                max={filterOptions.ageRange.max}
                className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-gray-500">to</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.ageMax}
                onChange={(e) => handleRangeChange('ageMax', e.target.value)}
                min={filterOptions.ageRange.min}
                max={filterOptions.ageRange.max}
                className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Product Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Category
            </label>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {filterOptions.categories.map(category => (
                <label key={category} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.category.includes(category)}
                    onChange={() => handleMultiSelectChange('category', category)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{category}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags
            </label>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {filterOptions.tags.map(tag => (
                <label key={tag} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.tags.includes(tag)}
                    onChange={() => handleMultiSelectChange('tags', tag)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{tag}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Payment Method
            </label>
            <div className="space-y-2">
              {filterOptions.paymentMethods.map(method => (
                <label key={method} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.paymentMethod.includes(method)}
                    onChange={() => handleMultiSelectChange('paymentMethod', method)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{method}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Date Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Range
            </label>
            <div className="flex flex-col gap-2">
              <input
                type="date"
                value={filters.dateStart}
                onChange={(e) => handleRangeChange('dateStart', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="date"
                value={filters.dateEnd}
                onChange={(e) => handleRangeChange('dateEnd', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

