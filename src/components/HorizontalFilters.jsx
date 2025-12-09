import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getFilterOptions } from '../services/salesService';

export default function HorizontalFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filterOptions, setFilterOptions] = useState(null);
  const [loading, setLoading] = useState(true);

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

  const updateFilter = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    const newParams = new URLSearchParams(searchParams);
    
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
    
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handleMultiSelectChange = (filterKey, value) => {
    const currentValues = filters[filterKey] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    updateFilter(filterKey, newValues);
  };

  if (loading || !filterOptions) {
    return <div className="mb-4">Loading filters...</div>;
  }

  const getSelectedCount = (filterKey) => {
    const values = filters[filterKey];
    return Array.isArray(values) ? values.length : (values ? 1 : 0);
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

  const resetAllFilters = () => {
    const newParams = new URLSearchParams();
    // Preserve search and sort if they exist
    if (searchParams.get('search')) {
      newParams.set('search', searchParams.get('search'));
    }
    if (searchParams.get('sort')) {
      newParams.set('sort', searchParams.get('sort'));
    }
    // Reset to page 1
    newParams.set('page', '1');
    setSearchParams(newParams);
    setFilters({
      region: [],
      gender: [],
      ageMin: '',
      ageMax: '',
      category: [],
      tags: [],
      paymentMethod: [],
      dateStart: '',
      dateEnd: '',
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-3 mb-6 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
      {/* Customer Region */}
      <div className="relative">
        <select
          value={filters.region[0] || ''}
          onChange={(e) => {
            if (e.target.value) {
              updateFilter('region', [e.target.value]);
            } else {
              updateFilter('region', []);
            }
          }}
          className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Customer Region</option>
          {filterOptions.regions.map(region => (
            <option key={region} value={region}>{region}</option>
          ))}
        </select>
        {getSelectedCount('region') > 0 && (
          <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {getSelectedCount('region')}
          </span>
        )}
      </div>

      {/* Gender */}
      <div className="relative">
        <select
          value={filters.gender[0] || ''}
          onChange={(e) => {
            if (e.target.value) {
              updateFilter('gender', [e.target.value]);
            } else {
              updateFilter('gender', []);
            }
          }}
          className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Gender</option>
          {filterOptions.genders.map(gender => (
            <option key={gender} value={gender}>{gender}</option>
          ))}
        </select>
      </div>

      {/* Age Range */}
      <div className="flex items-center gap-2">
        <input
          type="number"
          placeholder="Min Age"
          value={filters.ageMin}
          onChange={(e) => updateFilter('ageMin', e.target.value)}
          className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <span className="text-gray-500">-</span>
        <input
          type="number"
          placeholder="Max Age"
          value={filters.ageMax}
          onChange={(e) => updateFilter('ageMax', e.target.value)}
          className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Product Category */}
      <div className="relative">
        <select
          value={filters.category[0] || ''}
          onChange={(e) => {
            if (e.target.value) {
              updateFilter('category', [e.target.value]);
            } else {
              updateFilter('category', []);
            }
          }}
          className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Product Category</option>
          {filterOptions.categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      {/* Tags */}
      <div className="relative">
        <select
          value={filters.tags[0] || ''}
          onChange={(e) => {
            if (e.target.value) {
              updateFilter('tags', [e.target.value]);
            } else {
              updateFilter('tags', []);
            }
          }}
          className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Tags</option>
          {filterOptions.tags.map(tag => (
            <option key={tag} value={tag}>{tag}</option>
          ))}
        </select>
      </div>

      {/* Payment Method */}
      <div className="relative">
        <select
          value={filters.paymentMethod[0] || ''}
          onChange={(e) => {
            if (e.target.value) {
              updateFilter('paymentMethod', [e.target.value]);
            } else {
              updateFilter('paymentMethod', []);
            }
          }}
          className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Payment Method</option>
          {filterOptions.paymentMethods.map(method => (
            <option key={method} value={method}>{method}</option>
          ))}
        </select>
      </div>

      {/* Date Range */}
      <div className="flex items-center gap-2">
        <input
          type="date"
          value={filters.dateStart}
          onChange={(e) => updateFilter('dateStart', e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <span className="text-gray-500">to</span>
        <input
          type="date"
          value={filters.dateEnd}
          onChange={(e) => updateFilter('dateEnd', e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Reset Filters Button */}
      {hasActiveFilters() && (
        <button
          onClick={resetAllFilters}
          className="px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg text-sm font-medium hover:bg-red-100 hover:border-red-300 transition-colors flex items-center gap-2"
          title="Reset all filters"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          Reset Filters
        </button>
      )}
    </div>
  );
}

