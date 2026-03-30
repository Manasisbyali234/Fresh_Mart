import { ArrowRight, ShieldCheck, Truck } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-green-50 via-white to-emerald-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left content */}
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full mb-4 uppercase tracking-wide">
              🌿 100% Fresh & Organic
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
              Supermarket For{" "}
              <span className="text-green-500 relative">
                Fresh Grocery
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 10 Q150 2 298 10" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.4" />
                </svg>
              </span>
            </h1>
            <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto md:mx-0">
              Get fresh groceries delivered to your door in under 2 hours. Farm-fresh produce, dairy, bakery & more.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start mb-10">
              <button className="flex items-center justify-center gap-2 px-8 py-3.5 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-all hover:scale-105 shadow-lg shadow-green-200">
                Shop Now <ArrowRight className="w-4 h-4" />
              </button>
              <button className="flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-gray-200 text-gray-700 font-semibold rounded-full hover:border-green-500 hover:text-green-600 transition-all">
                View Deals
              </button>
            </div>
            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 justify-center md:justify-start text-sm text-gray-500">
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-green-500" />
                <span>Free delivery over $50</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                <span>100% secure checkout</span>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="flex-1 relative flex justify-center">
            <div className="relative w-80 h-80 md:w-[420px] md:h-[420px]">
              <div className="absolute inset-0 bg-green-200 rounded-full opacity-30 blur-3xl" />
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=600&fit=crop"
                alt="Fresh groceries"
                className="relative z-10 w-full h-full object-cover rounded-3xl shadow-2xl"
              />
              {/* Floating cards */}
              <div className="absolute -left-6 top-10 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-2 z-20">
                <span className="text-2xl">🥦</span>
                <div>
                  <p className="text-xs font-bold text-gray-800">Fresh Veggies</p>
                  <p className="text-xs text-green-500">From $1.99</p>
                </div>
              </div>
              <div className="absolute -right-6 bottom-16 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-2 z-20">
                <span className="text-2xl">🍎</span>
                <div>
                  <p className="text-xs font-bold text-gray-800">Organic Fruits</p>
                  <p className="text-xs text-green-500">50% Off Today</p>
                </div>
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-lg px-4 py-2 z-20 flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["🧑", "👩", "👨"].map((e, i) => (
                    <span key={i} className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center text-sm border-2 border-white">{e}</span>
                  ))}
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800">10k+ Happy Customers</p>
                  <div className="flex text-yellow-400 text-xs">{"★★★★★"}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
