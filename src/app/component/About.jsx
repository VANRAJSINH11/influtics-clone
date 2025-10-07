import React from "react";

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-20 text-center">
      <h2 className="text-3xl font-bold mb-6 text-blue-600">About Us</h2>
      <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
        Influtics is a leading digital marketing agency that provides innovative
        solutions to help businesses achieve success online. Our mission is to
        help brands grow through SEO, social media, content creation, and
        targeted advertising campaigns.
      </p>
      <img
        src="https://www.graffiti9.com/wp-content/uploads/2019/10/Website-Banner.jpg"
        alt="About"
        className="mx-auto mt-10 w-96 rounded-lg shadow-lg"
      />
    </section>
  );
}
