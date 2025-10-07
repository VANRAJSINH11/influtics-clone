import React from "react";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="max-w-6xl mx-auto px-6 py-20 text-center"
    >
      <h2 className="text-3xl font-bold mb-10 text-blue-600">
        What Our Clients Say
      </h2>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="bg-white shadow-lg p-8 rounded-2xl">
          <p className="text-gray-600 mb-4">
            "Influtics transformed our online presence and helped us generate
            more leads than ever before!"
          </p>
          <h4 className="font-semibold text-blue-600">
            – John Carter, CEO, Brandify
          </h4>
        </div>
        <div className="bg-white shadow-lg p-8 rounded-2xl">
          <p className="text-gray-600 mb-4">
            "A professional, creative, and data-driven team. They exceeded our
            expectations in every way."
          </p>
          <h4 className="font-semibold text-blue-600">
            – Sarah Lee, Marketing Manager, GrowthHub
          </h4>
        </div>
      </div>
    </section>
  );
}
