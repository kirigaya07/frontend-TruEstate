import { useSalesData } from '../hooks/useSalesData';
import Header from '../components/Header';
import SummaryCards from '../components/SummaryCards';
import HorizontalFilters from '../components/HorizontalFilters';
import SortDropdown from '../components/SortDropdown';
import TransactionTableFigma from '../components/TransactionTableFigma';
import PaginationControls from '../components/PaginationControls';

export default function Dashboard() {
  const { data, loading, error, pagination } = useSalesData();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-6">
        <Header />

        <SummaryCards />

        <div className="flex items-center justify-between mb-4">
          <HorizontalFilters />
          <SortDropdown />
        </div>

        <TransactionTableFigma data={data} loading={loading} error={error} />
        
        {!loading && !error && data.length > 0 && (
          <PaginationControls pagination={pagination} />
        )}
      </div>
    </div>
  );
}
