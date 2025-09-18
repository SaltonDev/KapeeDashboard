
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Eye } from 'lucide-react';

const visitorData = [
  { name: 'Desktop', value: 65, color: '#06b6d4' },
  { name: 'Mobile', value: 25, color: '#f59e0b' },
  { name: 'Tablet', value: 10, color: '#10b981' }
];

const VisitorInsights = () => {
  return (
    <div className="bg-white-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-300/50">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-black">Visitor Insights</h3>
        <div className="flex items-center space-x-2">
          <Eye className="w-4 h-4 text-emerald-500" />
          <span className="text-emerald-500 text-sm font-medium">New Visitors</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={visitorData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={5}
            dataKey="value"
          >
            {visitorData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#fff'
            }} 
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex justify-center space-x-6 mt-4">
        {visitorData.map((item) => (
          <div key={item.name} className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-1">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
              <span className="text-black text-sm">{item.name}</span>
            </div>
            <p className="text-slate-600 text-sm">{item.value}%</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VisitorInsights;
