import React from "react";

const ProductCard = ({ product }) => {

  const handleAddToCart = () => {
    console.log(`${product.name} added to cart`);
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-4">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover rounded-lg"
      />
      <h3 className="mt-4 text-lg font-semibold">{product.name}</h3>
      <p className="text-gray-600">Category: {product.category}</p>
      <p className="font-bold text-blue-600">${product.price}</p>
      <p className="text-yellow-500">⭐ {product.rating}</p>
      <button
        onClick={handleAddToCart}
        className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
