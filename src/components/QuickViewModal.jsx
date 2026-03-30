import { X, ShoppingCart, Heart, Share2, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function QuickViewModal() {
  const { quickView, setQuickView, addToCart } = useCart();

  if (!quickView) return null;

  const discount = Math.round(((quickView.originalPrice - quickView.price) / quickView.originalPrice) * 100);

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={() => setQuickView(null)}
      >
        <div
          className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col sm:flex-row">
            {/* Image */}
            <div className="relative sm:w-1/2 bg-gray-50">
              <img
                src={quickView.image}
                alt={quickView.name}
                className="w-full h-64 sm:h-full object-cover"
              />
              <span className={`absolute top-4 left-4 ${quickView.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                {quickView.badge}
              </span>
              <button
                onClick={() => setQuickView(null)}
                className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Details */}
            <div className="sm:w-1/2 p-6 flex flex-col">
              <p className="text-xs text-green-600 font-semibold uppercase tracking-wide mb-1">{quickView.category}</p>
              <h2 className="text-xl font-bold text-gray-900 mb-3">{quickView.name}</h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.round(quickView.rating) ? "fill-current" : "text-gray-200 fill-current"}`} />
                  ))}
                </div>
                <span className="text-sm text-gray-500">{quickView.rating} ({quickView.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-extrabold text-gray-900">${quickView.price.toFixed(2)}</span>
                {quickView.originalPrice > quickView.price && (
                  <>
                    <span className="text-lg text-gray-400 line-through">${quickView.originalPrice.toFixed(2)}</span>
                    <span className="bg-red-100 text-red-600 text-sm font-bold px-2 py-0.5 rounded-full">-{discount}%</span>
                  </>
                )}
              </div>

              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                Fresh, high-quality {quickView.name.toLowerCase()} sourced directly from local farms. Packed with nutrients and delivered fresh to your door.
              </p>

              {/* Stock */}
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                <span className="text-sm text-green-600 font-medium">In Stock — Ready to ship</span>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-auto">
                <button
                  onClick={() => { addToCart(quickView); setQuickView(null); }}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl transition-all hover:scale-[1.02]"
                >
                  <ShoppingCart className="w-4 h-4" /> Add to Cart
                </button>
                <button className="w-12 h-12 border border-gray-200 rounded-xl flex items-center justify-center hover:border-red-400 hover:text-red-500 transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="w-12 h-12 border border-gray-200 rounded-xl flex items-center justify-center hover:border-blue-400 hover:text-blue-500 transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
