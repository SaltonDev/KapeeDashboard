import React, { useEffect, useState } from "react";
import type { Order } from "../types/Order";
import { fetchOrders, updateOrder } from "../api";

const API_BASE_URL = "https://ecommerce-backend-8dup.onrender.com";

const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "all-orders" | "pending-orders" | "completed-orders"
  >("all-orders");

  // Load orders
  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await fetchOrders();
      setOrders(data);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // Filter orders based on active tab
  const filteredOrders = orders.filter((order) => {
    if (activeTab === "pending-orders") return order.status === "pending";
    if (activeTab === "completed-orders") return order.status === "completed";
    return true;
  });

  // Mark an order as completed
  const handleCompleteOrder = async (id: string) => {
    try {
      const updated = await updateOrder(id, { status: "completed" });
      setOrders((prev) => prev.map((o) => (o._id === id ? updated : o)));
    } catch (err) {
      console.error("Failed to update order:", err);
    }
  };

  // Delete an order
  const handleDeleteOrder = async (id: string) => {
    if (!confirm("Are you sure you want to delete this order?")) return;

    try {
      const res = await fetch(`${API_BASE_URL}/api/orders/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete order");
      setOrders((prev) => prev.filter((o) => o._id !== id));
      alert("Order deleted successfully!");
    } catch (err) {
      console.error("Failed to delete order:", err);
      alert("Error deleting order.");
    }
  };

  const renderOrders = () => {
    if (loading) return <p>Loading orders...</p>;
    if (!filteredOrders.length) return <p>No orders found.</p>;

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredOrders.map((order) => (
          <div
            key={order._id}
            className="border p-4 rounded shadow hover:shadow-md transition"
          >
            <h3 className="font-semibold text-lg">Order ID: {order._id}</h3>
            <p>Total: ${order.total}</p>
            <p>
              Status:{" "}
              <span
                className={`font-bold ${
                  order.status === "pending"
                    ? "text-yellow-500"
                    : "text-green-500"
                }`}
              >
                {order.status}
              </span>
            </p>
            <p>Created: {new Date(order.createdAt).toLocaleString()}</p>
            <p>Updated: {new Date(order.updatedAt).toLocaleString()}</p>

            {/* Complete button only for pending orders */}
            {order.status === "pending" && (
              <button
                onClick={() => handleCompleteOrder(order._id)}
                className="mt-2 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
              >
                Mark as Completed
              </button>
            )}

            {/* Delete button */}
            <button
              onClick={() => handleDeleteOrder(order._id)}
              className="mt-2 ml-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Orders</h2>
      <div className="flex space-x-4 mb-6">
        {["all-orders", "pending-orders", "completed-orders"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as typeof activeTab)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === tab
                ? "bg-yellow-400 text-black"
                : "bg-gray-100 text-black hover:bg-yellow-400 hover:text-white"
            }`}
          >
            {tab === "all-orders"
              ? "All Orders"
              : tab === "pending-orders"
              ? "Pending Orders"
              : "Completed Orders"}
          </button>
        ))}
      </div>

      <div className="p-4 bg-gray-50 rounded-lg shadow">{renderOrders()}</div>
    </div>
  );
};

export default OrdersPage;
