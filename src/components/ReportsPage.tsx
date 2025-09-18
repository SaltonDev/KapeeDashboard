

const ReportsPage = () => {
  return (
    <div className="text-black">
      <h1 className="text-3xl font-bold mb-4">Sales Reports</h1>
      <p className="text-gray-600 mb-6">View detailed sales analytics and performance reports.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-2">Monthly Sales</h2>
          <p className="text-gray-700">Charts and tables for monthly sales performance.</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-2">Top Products</h2>
          <p className="text-gray-700">List of best selling products and trends.</p>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
