import {
  FaTv,
  FaCouch,
  FaBed,
  FaUtensils,
  FaTable,
  FaArchive,
  FaDoorOpen,
  FaChair,
  FaBook,
  FaUmbrellaBeach,
} from "react-icons/fa";

export default function Solutions() {
  const items = [
    { title: "TV unit", slug: "tv-units", icon: FaTv, color: "#FF6B6B" }, // coral red
    { title: "Sofa set", slug: "sofa-sets", icon: FaCouch, color: "#4ECDC4" }, // turquoise
    { title: "Beds", slug: "beds", icon: FaBed, color: "#FFB347" }, // orange
    { title: "Dining table", slug: "dining-tables", icon: FaUtensils, color: "#A8E6CF" }, // mint
    { title: "Center table", slug: "center-tables", icon: FaTable, color: "#FF8C94" }, // pink
    { title: "Crockery unit", slug: "crockery-units", icon: FaArchive, color: "#C7B9FF" }, // lavender
    { title: "Foyer/console unit", slug: "foyer-console-units", icon: FaDoorOpen, color: "#6C5CE7" }, // deep purple
    { title: "Vanity unit", slug: "vanity-units", icon: FaChair, color: "#FDCB6E" }, // golden
    { title: "Study unit", slug: "study-units", icon: FaBook, color: "#00CEC9" }, // teal
    { title: "Outdoor furniture", slug: "outdoor-furniture", icon: FaUmbrellaBeach, color: "#FF9F4A" }, // warm apricot
  ];

  return (
    <section className="py-20 bg-gray-50">
      <h2 className="text-center text-3xl font-semibold mb-12 text-gray-800">
        End-to-End Furniture Solutions
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 max-w-7xl mx-auto px-6">
        {items.map((item) => (
          <a
            key={item.title}
            href={`https://essentialstudio.jsgallor.com/categories/${item.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center group block cursor-pointer"
          >
            {/* Icon container with soft background matching icon color */}
            <div
              className="w-20 h-20 mx-auto mb-4 rounded-full shadow-md flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg"
              style={{ backgroundColor: `${item.color}20` }} // 20 = 12% opacity
            >
              <item.icon
                className="w-10 h-10"
                style={{ color: item.color }}
              />
            </div>
            <p className="text-gray-800 text-sm font-medium group-hover:text-gray-950 transition-colors">
              {item.title}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}