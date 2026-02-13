import React from "react";

const Sort = ({ setSortOption }) => {
  return (
    <select
      onChange={(e) => setSortOption(e.target.value)}
      className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option value="">Sort By</option>
      <option value="priceLowHigh">Price: Low to High</option>
      <option value="priceHighLow">Price: High to Low</option>
      <option value="rating">Rating</option>
    </select>
  );
};

export default Sort;
