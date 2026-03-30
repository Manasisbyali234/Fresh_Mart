import { useState } from "react";
import { SlidersHorizontal, ChevronDown } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "./ProductCard";

const SORT_OPTIONS = ["Featured", "Price: Low to High", "Price: High to Low", "Top Rated", "Newest"];
const FILTER_TABS = ["All", "Fresh Fruits", "Vegetables", "Dairy & Eggs", "Bakery", "Snacks", "Beverages"];

export default function ProductList() {
  const [activeTab, setActiveTab] = useState("All");
  const [sort, setSort] = useState("Featured");
  const [showSort, setShowSort] = useState(false);

  const filtered = products
    .filter((p) => activeTab === "All" || p.category === activeTab)
    .sort((a, b) => {
      if (sort === "Price: Low to High") return a.price - b.price;
      if (sort === "Price: High to Low") return b.price - a.price;
      if (sort === "Top Rated") return b.rating - a.rating;
      return 0;
    });

  return (
    <section className="max-w-7xl mx-auto px-4 py-14">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Popular Products</h2>
          <p className="text-gray-500 text-sm mt-1">Handpicked fresh items just for you</p>
        </div>
        {/* Sort */}
        <div className="relative">
          <button
            onClick={() => setShowSort(!showSort)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-700 hover:border-green-500 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            {sort}
            <ChevronDown className="w-4 h-4" />
          </button>
          {showSort && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-100 rounded-xl shadow-lg z-10 overflow-hidden">
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setSort(opt); setShowSort(false); }}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-green-50 hover:text-green-600 transition-colors ${sort === opt ? "text-green-600 font-medium bg-green-50" : "text-gray-700"}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === tab
                ? "bg-green-500 text-white shadow-md shadow-green-200"
                : "bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <span className="text-5xl">🛒</span>
          <p className="mt-3 text-lg font-medium">No products found</p>
        </div>
      )}

      <div className="text-center mt-10">
        <button className="px-8 py-3 border-2 border-green-500 text-green-600 font-semibold rounded-full hover:bg-green-500 hover:text-white transition-all">
          Load More Products
        </button>
      </div>
    </section>
  );
}
