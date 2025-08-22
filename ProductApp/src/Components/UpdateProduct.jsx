import React, { useState, useEffect } from "react";
import API from "../api";

function UpdateProduct() {
  const [products, setProducts] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [formData, setFormData] = useState({
    productName: "",
    price: "",
    imageUrl: "",
  });

  // Fetch all products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/product");
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  // Update form data when a product is selected
  useEffect(() => {
    if (!selectedId) return;
    const selectedProduct = products.find((p) => p._id === selectedId);
    if (selectedProduct) {
      setFormData({
        productName: selectedProduct.productName,
        price: selectedProduct.price,
        imageUrl: selectedProduct.imageUrl,
      });
    }
  }, [selectedId, products]);

  // Handle form change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle update
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!selectedId) return alert("Select a product first");

    try {
      await API.put(`/product/${selectedId}`, {
        productName: formData.productName,
        price: Number(formData.price),
        imageUrl: formData.imageUrl,
      });
      alert("Product updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating product");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-4 text-center">Update Product</h2>

      {/* Dropdown */}
      <select
        value={selectedId}
        onChange={(e) => setSelectedId(e.target.value)}
        className="w-full border p-2 rounded-md mb-4"
      >
        <option value="">Select a product</option>
        {products.map((p) => (
          <option key={p._id} value={p._id}>
            {p.productName}
          </option>
        ))}
      </select>

      {/* Form */}
      {selectedId && (
        <form onSubmit={handleUpdate} className="flex flex-col gap-4">
          <input
            type="text"
            name="productName"
            placeholder="Product Title"
            value={formData.productName}
            onChange={handleChange}
            className="border p-2 rounded-md"
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="border p-2 rounded-md"
          />
          <input
            type="text"
            name="imageUrl"
            placeholder="Image URL"
            value={formData.imageUrl}
            onChange={handleChange}
            className="border p-2 rounded-md"
          />
          <button
            type="submit"
            className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
          >
            Update Product
          </button>
        </form>
      )}
    </div>
  );
}

export default UpdateProduct;
