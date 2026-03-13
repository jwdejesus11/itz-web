import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-brand-navy selection:bg-brand-red selection:text-white">
      <Navbar />
      
      <section className="pt-40 pb-20 border-b border-white/5">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">Nuestros <span className="text-brand-red">Servicios</span>.</h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            Soluciones tecnológicas diseñadas para escalar su negocio y optimizar su infraestructura con los más altos estándares de la industria.
          </p>
        </div>
      </section>

      <Services />

      <section className="py-24 bg-white/5 border-y border-white/5">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-8">¿No está seguro de qué solución necesita?</h2>
          <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
            Nuestros consultores expertos le ayudarán a diagnosticar sus necesidades y diseñar una hoja de ruta de transformación digital a medida.
          </p>
          <Link 
            href="/contacto"
            className="inline-flex items-center gap-2 bg-brand-red text-white px-10 py-5 rounded-2xl font-bold hover:scale-105 transition-all shadow-2xl shadow-brand-red/20"
          >
            Agendar Consulta Estratégica
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
