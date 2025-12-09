import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getSalesStats } from '../services/salesService';

export default function SummaryCards() {
  const [searchParams] = useSearchParams();
  const [stats, setStats] = useState({
    totalUnits: 0,
    totalAmount: 0,
    totalDiscount: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        // Build params from URL
        const search = searchParams.get('search') || '';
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

        // Get aggregated stats from backend (calculates from ALL matching records)
        const result = await getSalesStats({
          search,
          filters,
          sort: searchParams.get('sort') || 'date_desc',
        });

        setStats({
          totalUnits: result.data?.totalUnits || 0,
          totalAmount: result.data?.totalAmount || 0,
          totalDiscount: result.data?.totalDiscount || 0,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
        setStats({
          totalUnits: 0,
          totalAmount: 0,
          totalDiscount: 0,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [searchParams]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-medium text-gray-600">Total units sold</span>
              <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {loading ? '...' : stats.totalUnits.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-medium text-gray-600">Total Amount</span>
              <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {loading ? '...' : formatCurrency(stats.totalAmount)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-medium text-gray-600">Total Discount</span>
              <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {loading ? '...' : formatCurrency(stats.totalDiscount)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

