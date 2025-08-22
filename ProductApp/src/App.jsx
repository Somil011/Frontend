import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TopBar from "./Components/TopBar";
import ProductCard from "./Components/ProductCard";
import AddProduct from "./Components/AddProduct";
import DeleteProduct from "./Components/DeleteProduct";
import UpdateProduct from "./Components/UpdateProduct";
import API from "./api";

function App() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/product");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <TopBar />

      <main className="max-w-5xl mx-auto px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={
              <div className="grid grid-cols-3 gap-6">
                {products.map((p) => (
                  <ProductCard
                    key={p._id}
                    title={p.productName}
                    price={p.price}
                    img={p.imageUrl}
                  />
                ))}
              </div>
            }
          />

          <Route path="/add" element={<AddProduct fetchProducts={fetchProducts} />} />
          <Route path="/update" element={<UpdateProduct fetchProducts={fetchProducts} />} />
          <Route path="/delete" element={<DeleteProduct fetchProducts={fetchProducts} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

