import React from "react";
import CategoryCard from "./CategoryCard";
import {
  Car,
  Construction,
  TreePine,
  Lightbulb,
  Trash2,
  Building,
  ShieldAlert,
  Droplets,
} from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Road & Infrastructure",
    description: "Potholes, broken sidewalks, traffic signals",
    icon: Construction,
    link: "/report?category=road",
  },
  {
    id: 2,
    name: "Traffic & Parking",
    description: "Illegal parking, traffic violations, signage issues",
    icon: Car,
    link: "/report?category=traffic",
  },
  {
    id: 3,
    name: "Parks & Environment",
    description: "Damaged trees, park maintenance, pollution",
    icon: TreePine,
    link: "/report?category=parks",
  },
  {
    id: 4,
    name: "Street Lighting",
    description: "Broken lights, dark areas, electrical issues",
    icon: Lightbulb,
    link: "/report?category=lighting",
  },
  {
    id: 5,
    name: "Waste Management",
    description: "Overflowing bins, illegal dumping, recycling",
    icon: Trash2,
    link: "/report?category=waste",
  },
  {
    id: 6,
    name: "Public Buildings",
    description: "Facility maintenance, accessibility issues",
    icon: Building,
    link: "/report?category=buildings",
  },
  {
    id: 7,
    name: "Safety Concerns",
    description: "Hazardous conditions, security issues",
    icon: ShieldAlert,
    link: "/report?category=safety",
  },
  {
    id: 8,
    name: "Utilities",
    description: "Water leaks, power outages, gas issues",
    icon: Droplets,
    link: "/report?category=utilities",
  },
];

const Categories = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">What Can You Report?</h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Choose from various categories to report issues in your community.
          Each report helps make our city better for everyone.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
