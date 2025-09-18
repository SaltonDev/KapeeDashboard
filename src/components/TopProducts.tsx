

const topProducts = [
  { id: 1, name: 'Premium Headphones', popularity: 78, sales: '78%', color: '#f59e0b' },
  { id: 2, name: 'Smart Home Hub', popularity: 62, sales: '62%', color: '#06b6d4' },
  { id: 3, name: 'Fitness Tracker Pro', popularity: 51, sales: '51%', color: '#3b82f6' },
  { id: 4, name: 'Wireless Earbuds', popularity: 29, sales: '29%', color: '#8b5cf6' }
];

const TopProducts = () => {
  return (
    <div className="bg-white-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-300/50">
      <h3 className="text-xl font-semibold text-black mb-6">Top Products</h3>
      <div className="space-y-4">
        {topProducts.map((product, index) => (
          <div key={product.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-100/30">
            <div className="flex items-center space-x-4">
              <span className="text-slate-400 font-mono text-sm w-6">{(index + 1).toString().padStart(2, '0')}</span>
              <div>
                <p className="text-black font-medium">{product.name}</p>
                <div className="w-24 h-2 bg-slate-600 rounded-full mt-2">
                  <div className="h-2 rounded-full" style={{ width: `${product.popularity}%`, backgroundColor: product.color }}></div>
                </div>
              </div>
            </div>
            <span className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm font-medium">{product.sales}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopProducts;
