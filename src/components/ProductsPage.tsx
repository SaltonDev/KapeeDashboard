import React, { useState, useEffect } from "react";
import { fetchProducts } from "../api";
import type { Product } from "../types/Product";

interface ProductsPageProps {
  activeSubTab: "all-products" | "add-product" | "categories";
}

const API_BASE_URL = "https://ecommerce-backend-8dup.onrender.com";

const ProductsPage: React.FC<ProductsPageProps> = ({ activeSubTab }) => {
  // 🔹 State
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Fetch products
  useEffect(() => {
    const getProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  // Handle add product
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) return alert("Name and price are required");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("description", description);
    if (image) formData.append("image", image);

    try {
      setSubmitting(true);
      const res = await fetch(`${API_BASE_URL}/api/products`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      console.log("Product added:", data);
      // Reset form
      setName("");
      setPrice("");
      setDescription("");
      setImage(null);
      alert("Product added successfully!");
      // Refresh product list
      setProducts((prev) => [...prev, data]);
    } catch (err) {
      console.error("Error adding product:", err);
    } finally {
      setSubmitting(false);
    }
  };

  // Handle delete product
  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const res = await fetch(`${API_BASE_URL}/api/products/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete product");
      setProducts((prev) => prev.filter((p) => p._id !== id));
      alert("Product deleted successfully!");
    } catch (err) {
      console.error("Error deleting product:", err);
      alert("Error deleting product.");
    }
  };

  const renderContent = () => {
    switch (activeSubTab) {
      case "all-products":
        if (loading) return <p>Loading products...</p>;
        if (!products.length) return <p>No products found.</p>;
        return (
          <div className="grid grid-cols-3 gap-4">
            {products.map((p) => (
              <div
                key={p._id}
                className="border rounded-lg p-4 shadow hover:shadow-md transition"
              >
                {p.image && (
                  <img
                    src={`${API_BASE_URL}/${p.image}`}
                    alt={p.name}
                    className="w-full h-40 object-cover mb-2 rounded"
                  />
                )}
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="text-gray-600">{p.description}</p>
                <p className="font-bold mt-2">${p.price}</p>
                <button
                  onClick={() => handleDeleteProduct(p._id)}
                  className="mt-3 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        );

      case "add-product":
        return (
          <form
            onSubmit={handleAddProduct}
            className="flex flex-col gap-4 max-w-md"
          >
            <input
              type="text"
              placeholder="Product Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-2 rounded"
            />
            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="border p-2 rounded"
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border p-2 rounded"
            />
            <input
              type="file"
              onChange={(e) =>
                setImage(e.target.files ? e.target.files[0] : null)
              }
            />
            <button
              type="submit"
              className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
              disabled={submitting}
            >
              {submitting ? "Adding..." : "Add Product"}
            </button>
          </form>
        );

      case "categories":
        return <p>Product categories management will be here.</p>;

      default:
        return <p>All products list will be displayed here.</p>;
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Products</h2>
      <div className="p-4 bg-gray-50 rounded-lg shadow">{renderContent()}</div>
    </div>
  );
};

export default ProductsPage;
