import axios from "axios";
import type { Product } from "./types/Product";
import type { Order } from "./types/Order";

const API = axios.create({
  baseURL: "https://ecommerce-backend-8dup.onrender.com/api",
});

// Products API
export const fetchProducts = async (): Promise<Product[]> => {
  const { data } = await API.get<Product[]>("/products");
  return data;
};

// Orders API
export const fetchOrders = async (): Promise<Order[]> => {
  const { data } = await API.get<Order[]>("/orders");
  return data;
};

export const updateOrder = async (id: string, payload: Partial<Order>): Promise<Order> => {
  const { data } = await API.put<Order>(`/orders/${id}`, payload);
  return data;
};

export const deleteOrder = async (id: string): Promise<{ message: string }> => {
  const { data } = await API.delete(`/orders/${id}`);
  return data;
};
