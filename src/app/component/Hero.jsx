import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 pt-28 pb-16"
    >
      <div className="md:w-1/2">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
          Digital <span className="text-blue-600">Marketing</span> Solutions For
          Your Business
        </h1>
        <p className="text-gray-600 text-lg mb-8">
          We help brands to grow, connect, and engage with their audiences using
          data-driven strategies and creative content.
        </p>
        <div className="space-x-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700">
            Get Started
          </button>
          <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-full hover:bg-blue-50">
            Learn More
          </button>
        </div>
      </div>
      <div className="md:w-1/2 mt-10 md:mt-0">
        <img
          src="https://cdn.prod.website-files.com/605826c62e8de87de744596e/63f5e30a4d577354fdfce512_Duotone-Master-ssssFile-copy.jpg"
          alt="Hero"
          className="w-full"
        />
      </div>
    </section>
  );
}
