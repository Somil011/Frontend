import React from "react";
import { Link } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import ProductCard from "./ProductCard";
function TopBar() {


  return (
    <header className="w-full bg-gray-600 text-white">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-center gap-8">
        <Link to="/" className="px-4 py-2 rounded-md hover:bg-gray-700">
          Home
        </Link>
        <Link to="/add" className="px-4 py-2 rounded-md hover:bg-gray-700">
          Add Product
        </Link>
        <Link to="/delete" className="px-4 py-2 rounded-md hover:bg-gray-700">
          Delete Product
        </Link>
        <Link to="/update" className="px-4 py-2 rounded-md hover:bg-gray-700">
          Update Product
        </Link>
      </div>
    </header>
  );
}

export default TopBar;
