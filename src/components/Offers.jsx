const offers = [
  {
    id: 1,
    title: "Fresh Organic Fruits",
    subtitle: "Up to 40% Off",
    cta: "Shop Fruits",
    bg: "from-green-400 to-emerald-600",
    emoji: "🍓",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=500&h=300&fit=crop",
  },
  {
    id: 2,
    title: "Daily Dairy Deals",
    subtitle: "Save 25% Today",
    cta: "Shop Dairy",
    bg: "from-yellow-400 to-orange-500",
    emoji: "🥛",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&h=300&fit=crop",
  },
  {
    id: 3,
    title: "Snacks & Beverages",
    subtitle: "Buy 2 Get 1 Free",
    cta: "Shop Now",
    bg: "from-purple-400 to-pink-500",
    emoji: "🍿",
    image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=500&h=300&fit=crop",
  },
];

export default function Offers() {
  return (
    <section className="bg-gray-50 py-14">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Daily Best Sales</h2>
          <p className="text-gray-500 text-sm mt-1">Don't miss out on today's hottest deals</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="relative rounded-2xl overflow-hidden group cursor-pointer"
            >
              <img
                src={offer.image}
                alt={offer.title}
                className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${offer.bg} opacity-80`} />
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div>
                  <span className="text-4xl">{offer.emoji}</span>
                  <h3 className="text-white font-bold text-xl mt-2">{offer.title}</h3>
                  <p className="text-white/90 text-sm font-medium">{offer.subtitle}</p>
                </div>
                <button className="self-start px-5 py-2 bg-white text-gray-800 text-sm font-bold rounded-full hover:bg-gray-100 transition-colors shadow-md">
                  {offer.cta} →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Countdown banner */}
        <div className="mt-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4 text-white">
          <div>
            <p className="text-sm font-medium opacity-90 mb-1">⚡ Flash Sale Ends In</p>
            <h3 className="text-2xl font-bold">Get 30% Off Your First Order!</h3>
            <p className="text-sm opacity-80 mt-1">Use code: <span className="font-bold bg-white/20 px-2 py-0.5 rounded">FRESH30</span></p>
          </div>
          <div className="flex gap-3 text-center">
            {[["12", "Hours"], ["45", "Mins"], ["30", "Secs"]].map(([val, label]) => (
              <div key={label} className="bg-white/20 rounded-xl px-4 py-3 min-w-[64px]">
                <p className="text-2xl font-bold">{val}</p>
                <p className="text-xs opacity-80">{label}</p>
              </div>
            ))}
          </div>
          <button className="px-6 py-3 bg-white text-green-600 font-bold rounded-full hover:bg-gray-100 transition-colors shadow-lg shrink-0">
            Claim Offer
          </button>
        </div>
      </div>
    </section>
  );
}
