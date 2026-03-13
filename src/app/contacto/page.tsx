import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQAndContact from "@/components/Contact";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-brand-navy selection:bg-brand-red selection:text-white">
      <Navbar />
      <div className="pt-20">
        <FAQAndContact />
      </div>
      <Footer />
    </main>
  );
}
