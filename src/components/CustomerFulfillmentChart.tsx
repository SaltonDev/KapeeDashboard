
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const customerFulfillmentData = [
  { month: 'Jan', thisMonth: 4785, lastMonth: 4028 },
  { month: 'Feb', thisMonth: 4200, lastMonth: 4100 },
  { month: 'Mar', thisMonth: 4800, lastMonth: 3900 },
  { month: 'Apr', thisMonth: 4500, lastMonth: 4200 },
  { month: 'May', thisMonth: 5100, lastMonth: 4400 },
  { month: 'Jun', thisMonth: 4900, lastMonth: 4600 }
];

const CustomerFulfillmentChart = () => {
  return (
    <div className="bg-white-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-300/50">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">Customer Fulfillment</h3>
        <div className="flex space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
            <span className="text-slate-400">This Month: $4,785</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <span className="text-slate-400">Last Month: $4,028</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={customerFulfillmentData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="month" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1f2937', 
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#fff'
            }} 
          />
          <Area type="monotone" dataKey="thisMonth" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.7} />
          <Area type="monotone" dataKey="lastMonth" stackId="2" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.7} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomerFulfillmentChart;
