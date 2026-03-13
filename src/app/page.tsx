import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Products from "@/components/Products";
import WhyUs from "@/components/WhyUs";
import Industries from "@/components/Industries";
import Testimonials from "@/components/Testimonials";
import FAQAndContact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-navy selection:bg-brand-red selection:text-white">
      <Navbar />
      <Hero />
      <Services />
      <Products />
      <WhyUs />
      <Industries />
      <Testimonials />
      <FAQAndContact />
      <Footer />
    </main>
  );
}
