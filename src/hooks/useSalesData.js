import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getSales } from '../services/salesService';

export function useSalesData() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    totalItems: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  // Parse URL params to state
  const getParamsFromURL = () => {
    const search = searchParams.get('search') || '';
    const sort = searchParams.get('sort') || 'date_desc';
    const page = parseInt(searchParams.get('page') || '1');

    // Parse filters
    const filters = {
      region: searchParams.getAll('region'),
      gender: searchParams.getAll('gender'),
      ageMin: searchParams.get('ageMin') || '',
      ageMax: searchParams.get('ageMax') || '',
      category: searchParams.getAll('category'),
      tags: searchParams.getAll('tags'),
      paymentMethod: searchParams.getAll('paymentMethod'),
      dateStart: searchParams.get('dateStart') || '',
      dateEnd: searchParams.get('dateEnd') || '',
    };

    return { search, filters, sort, page };
  };

  // Update URL params from state
  const updateURLParams = (updates) => {
    const newParams = new URLSearchParams();

    // Search
    if (updates.search) {
      newParams.set('search', updates.search);
    }

    // Filters
    if (updates.filters) {
      const { filters } = updates;
      filters.region?.forEach(r => newParams.append('region', r));
      filters.gender?.forEach(g => newParams.append('gender', g));
      if (filters.ageMin) newParams.set('ageMin', filters.ageMin);
      if (filters.ageMax) newParams.set('ageMax', filters.ageMax);
      filters.category?.forEach(c => newParams.append('category', c));
      filters.tags?.forEach(t => newParams.append('tags', t));
      filters.paymentMethod?.forEach(p => newParams.append('paymentMethod', p));
      if (filters.dateStart) newParams.set('dateStart', filters.dateStart);
      if (filters.dateEnd) newParams.set('dateEnd', filters.dateEnd);
    }

    // Sort
    if (updates.sort) {
      newParams.set('sort', updates.sort);
    }

    // Page
    if (updates.page) {
      newParams.set('page', updates.page.toString());
    }

    setSearchParams(newParams, { replace: true });
  };

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = getParamsFromURL();
        const result = await getSales({
          search: params.search,
          filters: params.filters,
          sort: params.sort,
          page: params.page,
          limit: 10,
        });

        setData(result.data || []);
        setPagination(result.pagination || {
          page: 1,
          totalPages: 1,
          totalItems: 0,
          hasNextPage: false,
          hasPreviousPage: false,
        });
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to fetch sales data');
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [searchParams]);

  return {
    data,
    loading,
    error,
    pagination,
    updateURLParams,
    getParamsFromURL,
  };
}

