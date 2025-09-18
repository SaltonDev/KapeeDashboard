
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const salesData = [
  { name: 'Jan', volume: 85, service: 78 },
  { name: 'Feb', volume: 92, service: 85 },
  { name: 'Mar', volume: 78, service: 90 },
  { name: 'Apr', volume: 95, service: 82 },
  { name: 'May', volume: 88, service: 94 },
  { name: 'Jun', volume: 76, service: 88 }
];

const PerformanceChart = () => {
  return (
    <div className="bg-white-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-300/50">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">Performance Metrics</h3>
        <div className="flex space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
            <span className="text-black-400">Volume</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-slate-400">Service</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={salesData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="name" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1f2937', 
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#fff'
            }} 
          />
          <Bar dataKey="volume" fill="#06b6d4" radius={[4, 4, 0, 0]} />
          <Bar dataKey="service" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceChart;
