import React, { useState } from "react";

const AllCategories = () => {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const categories = [
    {
      name: "Home Services",
      description: "Plumbing, electrical, cleaning, and more.",
      image: "/images/home-services.jpg",
    },
    {
      name: "Education",
      description: "Tutoring, language lessons, online classes.",
      image: "/images/education.jpg",
    },
    {
      name: "Health & Wellness",
      description: "Fitness trainers, yoga, therapy, consultations.",
      image: "/images/health.jpg",
    },
    {
      name: "Business",
      description: "Consulting, marketing, legal and finance services.",
      image: "/images/business.jpg",
    },
    {
      name: "Technology",
      description: "Web development, app design, and IT solutions.",
      image: "/images/tech.jpg",
    },
  ];

  return (
    <div className="relative group">
      <button className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-xl hover:bg-siver-700 transition">
        ☰ All Categories
      </button>

      {/* Dropdown menu */}
      <div className="absolute left-0 mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
        {categories.map((cat, i) => (
          <div
            key={i}
            onMouseEnter={() => setHoveredCategory(cat)}
            onMouseLeave={() => setHoveredCategory(null)}
            className="flex items-center gap-4 p-3 hover:bg-gray-100 cursor-pointer"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-gray-800">{cat.name}</p>
              <p className="text-sm text-gray-500">{cat.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Hover preview (optional) */}
      {hoveredCategory && (
        <div className="absolute left-80 top-0 ml-2 bg-white border border-gray-200 rounded-xl shadow-xl w-56 p-4 transition-all z-50">
          <img
            src={hoveredCategory.image}
            alt={hoveredCategory.name}
            className="w-20 h-20 rounded-full object-cover mx-auto mb-2"
          />
          <p className="font-bold text-center text-gray-800">{hoveredCategory.name}</p>
          <p className="text-sm text-gray-500 text-center">
            {hoveredCategory.description}
          </p>
        </div>
      )}
    </div>
  );
};

export default AllCategories;
