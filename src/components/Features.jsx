import { Truck, BadgePercent, RotateCcw, Headphones } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    desc: "On all orders over $50. Fast & reliable shipping to your door.",
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    icon: BadgePercent,
    title: "Best Prices",
    desc: "We guarantee the lowest prices on all fresh produce.",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    desc: "Not satisfied? Return within 24 hours, no questions asked.",
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Our team is always here to help you with any questions.",
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
];

export default function Features() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-14">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map(({ icon: Icon, title, desc, color, bg }) => (
          <div
            key={title}
            className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className={`${bg} p-3 rounded-xl shrink-0 group-hover:scale-110 transition-transform`}>
              <Icon className={`w-6 h-6 ${color}`} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
