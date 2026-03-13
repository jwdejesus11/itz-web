import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const cases = [
  {
    title: "Modernización de Core Bancario",
    slug: "modernizacion-bancaria",
    industry: "Finanzas",
    description: "Migración de infraestructuras legadas a microservicios en Azure, reduciendo tiempos de procesamiento en un 40%.",
    image: "/case-banking.png"
  },
  {
    title: "Plataforma de Diagnóstico IA",
    slug: "diagnostico-ia-salud",
    industry: "Salud",
    description: "Desarrollo de un ecosistema de análisis de datos para detección temprana de anomalías clínicas.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800"
  }
];

export default function CasesPage() {
  return (
    <main className="min-h-screen bg-brand-navy selection:bg-brand-red selection:text-white">
      <Navbar />
      
      <section className="pt-40 pb-20 border-b border-white/5">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">Casos de <span className="text-brand-red">Éxito</span>.</h1>
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            Historias reales de como ITZ International ha impulsado el crecimiento de empresas mediante tecnología estratégica.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {cases.map((cs) => (
              <div key={cs.title} className="group relative overflow-hidden rounded-[32px] border border-white/5 bg-white/5 flex flex-col">
                <div className="relative aspect-video overflow-hidden">
                  <Image src={cs.image} alt={cs.title} fill className="object-cover opacity-100 transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy to-transparent" />
                </div>
                <div className="p-10 flex-1 flex flex-col">
                  <span className="text-brand-red font-bold text-xs uppercase tracking-widest">{cs.industry}</span>
                  <h2 className="text-3xl font-bold text-white mt-4 mb-6">{cs.title}</h2>
                  <p className="text-gray-400 mb-8 leading-relaxed flex-1">{cs.description}</p>
                  <Link 
                    href={`/casos-exito/${cs.slug}`}
                    className="inline-flex items-center gap-2 text-white font-bold group-hover:gap-4 transition-all"
                  >
                    Leer estudio de caso <ArrowRight size={18} className="text-brand-red" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
