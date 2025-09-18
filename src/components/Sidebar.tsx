import React, { useState } from "react";
import {
  Home,
  User,
  // TrendingUp,
  ShoppingCart,
  Package,
  FileText,
  MessageSquare,
  Settings,
  Star,
  Clock,
  LogOut,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 shadow-lg">
      <div className="p-6 border-b border-gray-200 flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 flex items-center justify-center">
          <img src="\src\assets\kp.svg" alt="Logo" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-black">Kapee Shop</h1>
          <p className="text-xs text-gray-500">Admin Dashboard</p>
        </div>
      </div>

      <nav className="mt-6 px-4">
        {/* Dashboard */}
        <button
          onClick={() => setActiveTab("dashboard")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl mb-2 transition-all duration-200 ${
            activeTab === "dashboard"
              ? "bg-yellow-400 text-black font-semibold shadow"
              : "text-black hover:text-yellow-400 hover:bg-gray-100"
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-sm font-medium">Dashboard</span>
        </button>

        {/* Profile */}
        <button
          onClick={() => setActiveTab("profile")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl mb-2 transition-all duration-200 ${
            activeTab === "profile"
              ? "bg-yellow-400 text-black font-semibold shadow"
              : "text-black hover:text-yellow-400 hover:bg-gray-100"
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-sm font-medium">Profile</span>
        </button>

        {/* Orders Dropdown */}
        <div className="mb-2">
          <button
            onClick={() => setOrdersOpen(!ordersOpen)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-black hover:text-yellow-400 hover:bg-gray-100 transition-all duration-200"
          >
            <div className="flex items-center space-x-3">
              <ShoppingCart className="w-5 h-5" />
              <span className="text-sm font-medium">Orders</span>
            </div>
            {ordersOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          {ordersOpen && (
            <div className="ml-8 mt-1 flex flex-col space-y-1">
              <button
                onClick={() => setActiveTab("all-orders")}
                className={`text-sm text-black px-3 py-2 rounded-lg transition-colors ${
                  activeTab === "all-orders" ? "bg-yellow-400 font-semibold" : "hover:bg-gray-100 hover:text-yellow-400"
                }`}
              >
                All Orders
              </button>
              <button
                onClick={() => setActiveTab("pending-orders")}
                className={`text-sm text-black px-3 py-2 rounded-lg transition-colors ${
                  activeTab === "pending-orders" ? "bg-yellow-400 font-semibold" : "hover:bg-gray-100 hover:text-yellow-400"
                }`}
              >
                Pending Orders
              </button>
              <button
                onClick={() => setActiveTab("completed-orders")}
                className={`text-sm text-black px-3 py-2 rounded-lg transition-colors ${
                  activeTab === "completed-orders" ? "bg-yellow-400 font-semibold" : "hover:bg-gray-100 hover:text-yellow-400"
                }`}
              >
                Completed Orders
              </button>
            </div>
          )}
        </div>

        {/* Products Dropdown */}
        <div className="mb-2">
          <button
            onClick={() => setProductsOpen(!productsOpen)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-black hover:text-yellow-400 hover:bg-gray-100 transition-all duration-200"
          >
            <div className="flex items-center space-x-3">
              <Package className="w-5 h-5" />
              <span className="text-sm font-medium">Products</span>
            </div>
            {productsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          {productsOpen && (
            <div className="ml-8 mt-1 flex flex-col space-y-1">
              <button
                onClick={() => setActiveTab("all-products")}
                className={`text-sm text-black px-3 py-2 rounded-lg transition-colors ${
                  activeTab === "all-products" ? "bg-yellow-400 font-semibold" : "hover:bg-gray-100 hover:text-yellow-400"
                }`}
              >
                All Products
              </button>
              <button
                onClick={() => setActiveTab("add-product")}
                className={`text-sm text-black px-3 py-2 rounded-lg transition-colors ${
                  activeTab === "add-product" ? "bg-yellow-400 font-semibold" : "hover:bg-gray-100 hover:text-yellow-400"
                }`}
              >
                Add Product
              </button>
              <button
                onClick={() => setActiveTab("categories")}
                className={`text-sm text-black px-3 py-2 rounded-lg transition-colors ${
                  activeTab === "categories" ? "bg-yellow-400 font-semibold" : "hover:bg-gray-100 hover:text-yellow-400"
                }`}
              >
                Categories
              </button>
            </div>
          )}
        </div>

        {/* Other Tabs */}
        {[
          { id: "reports", label: "Sales Report", icon: FileText },
          { id: "messages", label: "Messages", icon: MessageSquare },
          { id: "settings", label: "Settings", icon: Settings },
          { id: "favorites", label: "Favorites", icon: Star },
          { id: "history", label: "History", icon: Clock },
        ].map((item) => {
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl mb-2 transition-all duration-200 ${
                activeTab === item.id
                  ? "bg-yellow-400 text-black font-semibold shadow"
                  : "text-black hover:text-yellow-400 hover:bg-gray-100"
              }`}
            >
              <IconComponent className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="absolute bottom-6 left-4 right-4">
        <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-100 transition-all duration-200">
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
