import React from "react";

function ProductCard({ title, price,img }) {
  return (
 
      <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center w-50 text-center hover:shadow-lg transition">
        <div className="w-34 h-35 rounded-md mb-3">
            <img className="w-full h-full" src={img} alt="" />
        </div>
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-gray-600">₹{price}</p>
      </div>

  );
}

export default ProductCard;
