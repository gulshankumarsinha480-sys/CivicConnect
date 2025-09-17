import React from "react";
import { Users, CheckCircle, Clock } from "lucide-react";

const stats = [
  { id: 1, label: "Active Users", value: "15,000+", icon: <Users size={28} /> },
  { id: 2, label: "Issues Resolved", value: "8,500+", icon: <CheckCircle size={28} /> },
  { id: 3, label: "Avg Response", value: "72hrs", icon: <Clock size={28} /> },
];

const Stats = () => {
  return (
    <section className="bg-white py-12">
      <div className="container mx-auto px-6 lg:px-20 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        {stats.map((stat) => (
          <div key={stat.id} className="flex flex-col items-center">
            <div className="text-primary mb-2">{stat.icon}</div>
            <h3 className="text-2xl font-bold">{stat.value}</h3>
            <p className="text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
