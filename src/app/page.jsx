import Navbar from "./component/Navbar";
import Hero from "./component/Hero"
import Services from "./component/Services";
import About from "./component/About";
import Testimonials from "./component/Testimonials";
import Footer from "./component/Footer";

export default function Home() {
  return (
    <main className="bg-gray-50 text-gray-900">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <Footer />
    </main>
  );
}
