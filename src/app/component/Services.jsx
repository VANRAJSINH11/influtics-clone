import React from "react";
import { Megaphone, Globe, BarChart, Users } from "lucide-react";

const services = [
  {
    icon: <Megaphone size={40} />,
    title: "Brand Promotion",
    desc: "Boost your brand visibility and reach with our targeted digital marketing campaigns.",
  },
  {
    icon: <Globe size={40} />,
    title: "SEO Optimization",
    desc: "Rank higher on search engines with our proven SEO strategies.",
  },
  {
    icon: <BarChart size={40} />,
    title: "Data Analytics",
    desc: "Make informed decisions through actionable marketing insights.",
  },
  {
    icon: <Users size={40} />,
    title: "Social Media Marketing",
    desc: "Engage and grow your audience across all major platforms.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-blue-50 py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12 text-blue-600">Our Services</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {services.map((s, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition"
            >
              <div className="text-blue-600 flex justify-center mb-4">
                {s.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
