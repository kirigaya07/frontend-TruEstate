import { useSearchParams } from 'react-router-dom';

export default function PaginationControls({ pagination }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { page, totalPages, hasNextPage, hasPreviousPage } = pagination;

  const handlePageChange = (newPage) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', newPage.toString());
    setSearchParams(newParams);
  };

  if (totalPages <= 1) {
    return null;
  }

  // Generate page numbers to show (max 6 pages visible)
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 6;
    
    if (totalPages <= maxVisible) {
      // Show all pages if total is less than max
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show first page, last page, and pages around current
      if (page <= 3) {
        for (let i = 1; i <= maxVisible; i++) {
          pages.push(i);
        }
      } else if (page >= totalPages - 2) {
        for (let i = totalPages - maxVisible + 1; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        for (let i = page - 2; i <= page + 3; i++) {
          pages.push(i);
        }
      }
    }
    
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      {/* Go to First Page Button */}
      <button
        onClick={() => handlePageChange(1)}
        disabled={page === 1}
        className={`px-3 py-2 text-sm font-medium rounded-lg ${
          page === 1
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
        }`}
        title="Go to first page"
      >
        &lt;&lt;
      </button>

      {/* Page Number Buttons */}
      {pageNumbers.map((pageNum) => (
        <button
          key={pageNum}
          onClick={() => handlePageChange(pageNum)}
          className={`px-4 py-2 text-sm font-medium rounded-lg ${
            pageNum === page
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          {pageNum}
        </button>
      ))}

      {/* Go to Last Page Button */}
      <button
        onClick={() => handlePageChange(totalPages)}
        disabled={page === totalPages}
        className={`px-3 py-2 text-sm font-medium rounded-lg ${
          page === totalPages
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
        }`}
        title="Go to last page"
      >
        &gt;&gt;
      </button>
    </div>
  );
}

