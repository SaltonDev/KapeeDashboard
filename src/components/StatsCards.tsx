
import { DollarSign, ShoppingCart, Package, Users } from 'lucide-react';

const stats = [
  {
    id: 1,
    icon: DollarSign,
    value: '$8k',
    label: 'Total Sales',
    change: '-10%',
    bgGradient: 'from-blue-600 to-blue-700',
    textColor: 'text-blue-100',
    changeColor: 'bg-white/20 text-white',
    changeLabel: 'vs yesterday'
  },
  {
    id: 2,
    icon: ShoppingCart,
    value: '647',
    label: 'Total Orders',
    change: '+15%',
    bgGradient: 'from-emerald-600 to-emerald-700',
    textColor: 'text-emerald-100',
    changeColor: 'bg-white/20 text-white',
    changeLabel: 'vs yesterday'
  },
  {
    id: 3,
    icon: Package,
    value: '12',
    label: 'Products Sold',
    change: '+2%',
    bgGradient: 'from-purple-600 to-purple-700',
    textColor: 'text-purple-100',
    changeColor: 'bg-white/20 text-white',
    changeLabel: 'vs yesterday'
  },
  {
    id: 4,
    icon: Users,
    value: '18',
    label: 'New Customers',
    change: '-3%',
    bgGradient: 'from-orange-600 to-orange-700',
    textColor: 'text-orange-100',
    changeColor: 'bg-white/20 text-white',
    changeLabel: 'vs yesterday'
  }
];

const StatsCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-9 mb-8  ">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.id}
            className={`bg-gradient-to-r ${stat.bgGradient} rounded-2xl p-6 text-white shadow-xl`}
          >
            <div className="flex items-center justify-between mb-4">
              <Icon className="w-8 h-8 opacity-80" />
              <span className={`text-sm ${stat.changeColor} px-2 py-1 rounded-full`} >{stat.change}</span>
            </div>
            <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
            <p className={`${stat.textColor} text-sm`}>{stat.label}</p>
            <p className={`text-xs ${stat.textColor} mt-1`}>{stat.changeLabel}</p>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;
