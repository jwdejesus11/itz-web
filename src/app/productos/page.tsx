import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Products from "@/components/Products";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-brand-navy selection:bg-brand-red selection:text-white">
      <Navbar />
      
      <section className="pt-40 pb-20 border-b border-white/5">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">Nuestros <span className="text-brand-red">Productos</span>.</h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            Propiedad intelectual enfocada en resolver desafíos empresariales comunes con Inteligencia Artificial y automatización.
          </p>
        </div>
      </section>

      <Products />

      <Footer />
    </main>
  );
}
