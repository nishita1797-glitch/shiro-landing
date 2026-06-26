import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#172B36] selection:bg-[#FFC801] selection:text-[#172B36]">
      {/* Navbar header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* Features Bento/Accordion Section */}
        <Features />

        {/* Pricing Currency Switcher Section */}
        <Pricing />

        {/* Customer Testimonials Section */}
        <Testimonials />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}
