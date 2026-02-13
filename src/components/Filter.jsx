import React from "react";

const Filter = ({ categories, setCategory }) => {
  return (
    <select
      onChange={(e) => setCategory(e.target.value)}
      className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {categories.map((cat, index) => (
        <option key={index} value={cat}>{cat}</option>
      ))}
    </select>
  );
};

export default Filter;
