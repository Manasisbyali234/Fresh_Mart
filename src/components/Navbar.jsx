import { useState } from "react";
import { ShoppingCart, Search, Menu, X, ChevronDown, User, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { navCategories } from "../data/products";

export default function Navbar() {
  const { count, setCartOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("All");

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-1.5 shrink-0">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-800">
            Fresh<span className="text-green-500">Cart</span>
          </span>
        </a>

        {/* Search bar */}
        <div className="flex-1 hidden md:flex items-center border-2 border-green-500 rounded-full overflow-hidden max-w-2xl mx-auto">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2.5 text-sm text-gray-600 bg-gray-50 border-r border-gray-200 outline-none cursor-pointer"
          >
            <option>All</option>
            {navCategories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input
            type="text"
            placeholder="Search for products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2.5 text-sm outline-none"
          />
          <button className="px-5 py-2.5 transition-colors">
            <Search className="w-4 h-4 text-gray-500 hover:text-green-600" />
          </button>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3 ml-auto md:ml-0">
          <Link to="/login" className="hidden md:flex items-center gap-1.5 px-4 py-2 border border-green-500 text-green-600 rounded-full text-sm font-medium hover:bg-green-50 transition-colors">
            <User className="w-4 h-4" /> Login
          </Link>
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-full text-sm font-medium transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {count}
              </span>
            )}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile search */}
      <div className="md:hidden px-4 pb-3">
        <div className="flex items-center border-2 border-green-500 rounded-full overflow-hidden">
          <input
            type="text"
            placeholder="Search for products..."
            className="flex-1 px-4 py-2 text-sm outline-none"
          />
          <button className="px-4 py-2">
            <Search className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Mega menu bar */}
      <nav className="hidden md:block border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center gap-1">
            <li className="relative group">
              <button
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
                className="flex items-center gap-1 px-4 py-3 text-sm font-medium text-white bg-green-500 hover:bg-green-600 transition-colors"
              >
                <Menu className="w-4 h-4" /> All Categories <ChevronDown className="w-3 h-3" />
              </button>
              {megaOpen && (
                <div
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                  className="absolute top-full left-0 w-56 bg-white shadow-xl border border-gray-100 rounded-b-xl z-50"
                >
                  {navCategories.map((cat) => (
                    <a key={cat} href="#" className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors">
                      {cat}
                    </a>
                  ))}
                </div>
              )}
            </li>
            {["Home", "Shop", "Deals", "New Arrivals", "Blog", "Contact"].map((item) => (
              <li key={item}>
                <a href="#" className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3">
          {["Home", "Shop", "Deals", "New Arrivals", "Blog", "Contact"].map((item) => (
            <a key={item} href="#" className="block py-2 text-sm text-gray-700 hover:text-green-600 border-b border-gray-50">
              {item}
            </a>
          ))}
          <Link to="/login" className="mt-3 block w-full py-2 text-center border border-green-500 text-green-600 rounded-full text-sm font-medium">
            Login / Register
          </Link>
        </div>
      )}
    </header>
  );
}
