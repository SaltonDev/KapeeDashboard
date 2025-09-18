import React, { useState, type ReactNode } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

// Admin pages
import SalesDashboard from "../pages/SalesDashboard";
import ProfilePage from "../components/ProfilePage";
import OrdersPage from "../components/OrdersPage";
import ProductsPage from "../components/ProductsPage";
import ReportsPage from "../components/ReportsPage";
import MessagesPage from "../components/MessagesPage";
import SettingsPage from "../components/SettingsPage";

// Optional: type for sub-tabs
type OrderTab = "all-orders" | "pending-orders" | "completed-orders";
type ProductTab = "all-products" | "add-product" | "categories";

interface LayoutAdminProps {
  children?: ReactNode;
}

const LayoutAdmin: React.FC<LayoutAdminProps> = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <SalesDashboard />;
      case "profile":
        return <ProfilePage />;
      case "all-orders":
      case "pending-orders":
      case "completed-orders":
        return <OrdersPage activeSubTab={activeTab as OrderTab} />;
      case "all-products":
      case "add-product":
      case "categories":
        return <ProductsPage activeSubTab={activeTab as ProductTab} />;
      case "reports":
        return <ReportsPage />;
      case "messages":
        return <MessagesPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <SalesDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <div className="ml-64 min-h-screen">
        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="p-8">{renderContent()}</main>
      </div>
    </div>
  );
};

export default LayoutAdmin;
