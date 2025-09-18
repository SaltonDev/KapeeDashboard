import StatsCards from "../components/StatsCards";
import PerformanceChart from "../components/PerformanceChart";
import CustomerFulfillmentChart from "../components/CustomerFulfillmentChart";
import TopProducts from "../components/TopProducts";
import VisitorInsights from "../components/VisitorInsights";
import RevenueAnalytics from "../components/RevenueAnalytics";

const SalesDashboard = () => {
  return (
    <div>
      <StatsCards />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <PerformanceChart />
        <CustomerFulfillmentChart />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <TopProducts />
        <VisitorInsights />
        <RevenueAnalytics />
      </div>
    </div>
  );
};

export default SalesDashboard;
