import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../slices/CartSlice";
import { addToWishlist } from "../slices/WishlistSlice";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
  category: string;
};

const Products = () => {
  const dispatch = useDispatch();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("title");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        setProducts(res.data);
        setFilteredProducts(res.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    const fetchCategories = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products/categories");
        setCategories(res.data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchData();
    fetchCategories();
  }, []);

  useEffect(() => {
    let updated = [...products];

    if (selectedCategory) {
      updated = updated.filter(p => p.category === selectedCategory);
    }

    if (searchTerm) {
      updated = updated.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (sortBy === "title") {
      updated.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "priceLow") {
      updated.sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceHigh") {
      updated.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(updated);
    setCurrentPage(1);
  }, [products, selectedCategory, searchTerm, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginated = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="p-4 md:flex gap-6">
      {/* Sidebar */}
      <div className="w-full md:w-1/4 mb-6 md:mb-0 space-y-4">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 border rounded-md shadow-sm"
        />

        <div>
          <label className="font-semibold block mb-2">Category</label>
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
          >
            <option value="">All</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat[0].toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="font-semibold block mb-2">Sort by</label>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
          >
            <option value="title">Title</option>
            <option value="priceLow">Price: Low to High</option>
            <option value="priceHigh">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product List */}
      <div className="w-full md:w-3/4">
        <h2 className="text-2xl font-bold mb-4 text-center md:text-left">🛍️ Products</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {paginated.length ? (
            paginated.map(product => (
              <div
                key={product.id}
                className="bg-white rounded-xl p-4 shadow flex flex-col h-full"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-40 object-contain w-full mb-3"
                />
                <h3 className="font-semibold text-sm line-clamp-2">{product.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mt-1">
                  {product.description}
                </p>
                <div className="mt-auto flex justify-between items-center pt-4">
                  <span className="text-green-600 font-bold">${product.price}</span>
                  <button
                    onClick={() => dispatch(addToCart(product))}
                    className="bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700"
                  >
                    Add to Cart
                  </button>
                </div>
                <button
                  onClick={() => dispatch(addToWishlist(product))}
                  className="mt-2 text-indigo-600 text-sm hover:underline"
                >
                  ❤️ Add to Wishlist
                </button>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">No products found.</p>
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-6 gap-2">
          {Array.from({ length: totalPages }, (_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx + 1)}
              className={`px-3 py-1 rounded-md border ${
                currentPage === idx + 1
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-700"
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
