export default function TransactionTable({ data, loading, error }) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading transactions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">Error: {error}</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <p className="text-gray-600 text-lg">No transactions found</p>
        <p className="text-gray-500 text-sm mt-2">Try adjusting your search or filters</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sales Info
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Payment & Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Store & Employee
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((sale, index) => (
              <tr key={sale._id || index} className="hover:bg-gray-50">
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                  {formatDate(sale.date)}
                </td>
                <td className="px-4 py-4">
                  <div className="text-sm font-medium text-gray-900">{sale.customerName}</div>
                  <div className="text-xs text-gray-500">ID: {sale.customerId}</div>
                  <div className="text-xs text-gray-500">{sale.phoneNumber}</div>
                  <div className="text-xs text-gray-500">{sale.gender}, Age: {sale.age}</div>
                  <div className="text-xs text-gray-400">{sale.customerRegion} • {sale.customerType}</div>
                </td>
                <td className="px-4 py-4">
                  <div className="text-sm font-medium text-gray-900">{sale.productName}</div>
                  <div className="text-xs text-gray-500">ID: {sale.productId}</div>
                  <div className="text-xs text-gray-500">{sale.brand}</div>
                  <div className="text-xs text-gray-500">{sale.productCategory}</div>
                  {sale.tags && sale.tags.length > 0 && (
                    <div className="text-xs text-gray-400 mt-1">
                      Tags: {sale.tags.join(', ')}
                    </div>
                  )}
                </td>
                <td className="px-4 py-4">
                  <div className="text-sm text-gray-900">Qty: {sale.quantity}</div>
                  <div className="text-xs text-gray-500">Price: {formatCurrency(sale.pricePerUnit)}</div>
                  <div className="text-xs text-gray-500">Discount: {sale.discountPercentage}%</div>
                  <div className="text-xs text-gray-500">Total: {formatCurrency(sale.totalAmount)}</div>
                  <div className="text-sm font-medium text-gray-900">Final: {formatCurrency(sale.finalAmount)}</div>
                </td>
                <td className="px-4 py-4">
                  <div className="text-sm text-gray-900">{sale.paymentMethod}</div>
                  <div className="text-xs text-gray-500">{sale.deliveryType}</div>
                  <div className="mt-2">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      sale.orderStatus === 'Delivered' 
                        ? 'bg-green-100 text-green-800'
                        : sale.orderStatus === 'Pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {sale.orderStatus}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="text-xs text-gray-900">Store: {sale.storeId}</div>
                  <div className="text-xs text-gray-500">{sale.storeLocation}</div>
                  <div className="text-xs text-gray-900 mt-2">Salesperson: {sale.salespersonId}</div>
                  <div className="text-xs text-gray-500">{sale.employeeName}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

