import React, { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

type OrderTab = "all-orders" | "pending-orders" | "completed-orders";
type ProductTab = "all-products" | "add-product" | "categories";

const LayoutAdmin: React.FC<{ children?: ReactNode }> = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleSetTab = (tab: string) => {
    setActiveTab(tab);
    setIsSidebarOpen(false); // ✅ Auto-close sidebar on mobile
  };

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
    <div className="min-h-screen bg-white flex relative">
      {/* Sidebar with animation */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Overlay for mobile */}
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black z-30 lg:hidden"
              onClick={() => setIsSidebarOpen(false)}
            />

            {/* Sidebar */}
            <motion.div
              key="sidebar"
              initial={{ x: -260, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -260, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed lg:static z-40"
            >
              <Sidebar activeTab={activeTab} setActiveTab={handleSetTab} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 min-h-screen lg:ml-64 transition-all">
        {/* Header */}
        <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

        {/* Page Content */}
        <main className="p-8">{renderContent()}</main>
      </div>
    </div>
  );
};

export default LayoutAdmin;
