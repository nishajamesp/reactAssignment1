import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <h1 className="text-2xl font-bold text-center">Product Listing</h1>
      <a href="#shop" className="nav-link active">Shop</a>
      <a href="#about" className="nav-link">About</a>
      <a href="#contact" className="nav-link">Contact</a>
    </nav>
  );
};

export default Navbar;
