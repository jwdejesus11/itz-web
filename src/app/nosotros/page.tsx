import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Target, Users, Shield, Lightbulb } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-brand-navy selection:bg-brand-red selection:text-white">
      <Navbar />
      
      <section className="pt-40 pb-20 border-b border-white/5">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">Nuestra <span className="text-brand-red">Misión</span> es su Éxito.</h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              En ITZ International, combinamos años de experiencia técnica con un profundo entendimiento de la dinámica empresarial para entregar soluciones que realmente mueven la aguja.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-12">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <Target className="text-brand-red" /> Misión
                </h2>
                <p className="text-gray-400 text-lg">
                  Empoderar a las organizaciones mediante la implementación estratégica de tecnologías de vanguardia, asegurando su relevancia y competitividad en un mundo digital en constante evolución.
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <Lightbulb className="text-brand-red" /> Visión
                </h2>
                <p className="text-gray-400 text-lg">
                  Ser el socio tecnológico predilecto para la transformación digital en la región, reconocidos por nuestra integridad, innovación y capacidad de ejecución excepcional.
                </p>
              </div>
            </div>

            <div className="bg-white/5 p-12 rounded-[32px] border border-white/5">
              <h2 className="text-2xl font-bold text-white mb-8">Nuestros Valores</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <h3 className="text-brand-red font-bold">Excelencia</h3>
                  <p className="text-sm text-gray-500">No aceptamos menos que lo mejor en cada entrega.</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-brand-red font-bold">Innovación</h3>
                  <p className="text-sm text-gray-500">Buscamos constantemente la frontera tecnológica.</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-brand-red font-bold">Confianza</h3>
                  <p className="text-sm text-gray-500">Relaciones a largo plazo basadas en la transparencia.</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-brand-red font-bold">Compromiso</h3>
                  <p className="text-sm text-gray-500">Su éxito es nuestro único indicador de logro.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
