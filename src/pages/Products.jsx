import React, { useState, useEffect } from "react";
import { products, brands, categories, priceRanges } from "../data";

const Products = () => {
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState(priceRanges[0]);


  const [currentPage, setCurrentPage] = useState(1);


  const filteredProducts = products.filter((product) => {
    const brandMatch =
      selectedBrand === "All" || product.brand === selectedBrand;

    const categoryMatch =
      selectedCategory === "All" || product.category === selectedCategory;

    const priceMatch =
      product.price >= selectedPrice.min &&
      product.price <= selectedPrice.max;

    return brandMatch && categoryMatch && priceMatch;
  });

  // 🔢 2 PART pagination logic
  const itemsPerPage = Math.ceil(filteredProducts.length / 2);
  const totalPages = 2;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );


  useEffect(() => {
    setCurrentPage(1);
  }, [selectedBrand, selectedCategory, selectedPrice]);

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-semibold mb-6">Products</h1>

   
      <div className="flex gap-4 mb-8">
     
        <select
          className="bg-gray-800 p-2 rounded"
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
        >
          <option value="All">All Brands</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>

        <select
          className="bg-gray-800 p-2 rounded"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Price */}
        <select
          className="bg-gray-800 p-2 rounded"
          onChange={(e) => setSelectedPrice(priceRanges[e.target.value])}
        >
          {priceRanges.map((range, index) => (
            <option key={index} value={index}>
              {range.label}
            </option>
          ))}
        </select>
      </div>

  
      <div className="grid grid-cols-3 gap-6">
        {paginatedProducts.length > 0 ? (
          paginatedProducts.map((product) => (
            <div
              key={product.id}
              className="bg-gray-800 p-4 rounded hover:scale-105 transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-40 w-full object-cover rounded mb-3"
              />
              <h2 className="font-semibold">{product.name}</h2>
              <p className="text-sm text-gray-400">{product.description}</p>
              <p className="mt-2 font-bold">₹{product.price}</p>
            </div>
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>

      {filteredProducts.length > itemsPerPage && (
        <div className="flex justify-center gap-4 mt-10">
          {[1, 2].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-5 py-2 rounded font-semibold ${
                currentPage === page
                  ? "bg-white text-black"
                  : "bg-gray-800 hover:bg-gray-700"
              }`}
            >
              Part {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
