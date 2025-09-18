
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calendar } from 'lucide-react';

const earningsData = [
  { period: 'Week 1', revenue: 12500, expenses: 8200 },
  { period: 'Week 2', revenue: 15200, expenses: 9800 },
  { period: 'Week 3', revenue: 18400, expenses: 11200 },
  { period: 'Week 4', revenue: 16800, expenses: 10500 }
];

const RevenueAnalytics = () => {
  return (
    <div className="bg-white-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-300/50">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">Revenue Analytics</h3>
        <Calendar className="w-5 h-5 text-slate-400" />
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={earningsData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="period" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1f2937', 
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#fff'
            }} 
          />
          <Line 
            type="monotone" 
            dataKey="revenue" 
            stroke="#10b981" 
            strokeWidth={3}
            dot={{ fill: '#10b981', strokeWidth: 2, r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="expenses" 
            stroke="#ef4444" 
            strokeWidth={3}
            dot={{ fill: '#ef4444', strokeWidth: 2, r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex justify-center space-x-6 mt-4">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
            <span className="text-white text-sm">Revenue</span>
          </div>
          <p className="text-slate-400 text-sm">$15.7K avg</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-white text-sm">Expenses</span>
          </div>
          <p className="text-slate-400 text-sm">$9.9K avg</p>
        </div>
      </div>
    </div>
  );
};

export default RevenueAnalytics;
