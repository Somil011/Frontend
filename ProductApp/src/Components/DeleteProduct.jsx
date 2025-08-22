import { useEffect, useState } from "react";
import API from "../api"; // axios instance

export default function DeleteProduct() {
  const [products, setProducts] = useState([]);

  // fetch products
  const fetchProducts = async () => {
    try {
      const res = await API.get("/product"); // ✅ correct route
      setProducts(res.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // delete product
  const handleDelete = async (id) => {
    try {
      await API.delete(`/product/${id}`); // ✅ correct route
      setProducts((prev) => prev.filter((p) => p._id !== id)); // ✅ UI update
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold text-center mb-6">Delete Product</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="bg-gray-200 p-4 rounded-lg shadow-md flex flex-col items-center"
          >
            <img
              src={product.imageUrl || "https://via.placeholder.com/150"} // ✅ backend field
              alt={product.productName}
              className="w-40 h-40 object-cover border mb-3"
            />
            <h2 className="text-lg font-semibold">{product.productName}</h2>
            <p className="text-gray-700 mb-3">₹{product.price}</p>
            <button
              onClick={() => handleDelete(product._id)}
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
