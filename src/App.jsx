import React, { useState } from "react";
import productsData from "./data/products";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import SearchBar from "./components/SearchBar";
import Filter from "./components/Filter";
import Sort from "./components/Sort";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOption, setSortOption] = useState("");


  const categories = ["All"];

productsData.forEach(product => {
  if (!categories.includes(product.category)) {
    categories.push(product.category);
  }
});

  const filteredProducts = productsData
    .filter(product =>
      product.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter(product =>
      category === "All" ? true : product.category === category
    )
    .sort((a, b) => {
      if (sortOption === "priceLowHigh") return a.price - b.price;
      if (sortOption === "priceHighLow") return b.price - a.price;
      if (sortOption === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <SearchBar setSearch={setSearch} />
          <Filter categories={categories} setCategory={setCategory} />
          <Sort setSortOption={setSortOption} />
        </div>
        <ProductList products={filteredProducts} />
      </div>
    </div>
  );
}

export default App;
