import { categories } from "../data/products";

export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-14">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Shop by Category</h2>
          <p className="text-gray-500 text-sm mt-1">Explore our wide range of fresh products</p>
        </div>
        <a href="#" className="text-green-600 text-sm font-medium hover:underline hidden sm:block">
          View All →
        </a>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        {categories.map((cat) => (
          <a
            key={cat.id}
            href="#"
            className={`${cat.bg} rounded-2xl p-4 flex flex-col items-center gap-2 text-center group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer`}
          >
            <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
              {cat.icon}
            </span>
            <p className="text-xs font-semibold text-gray-800 leading-tight">{cat.name}</p>
            <p className="text-xs text-gray-400">{cat.count} items</p>
          </a>
        ))}
      </div>
    </section>
  );
}
