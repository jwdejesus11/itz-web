"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { ArrowLeft, Zap, Shield, TrendingUp } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";

const caseData: any = {
  "modernizacion-bancaria": {
    title: "Modernización de Core Bancario",
    industry: "Finanzas",
    image: "/case-banking.png",
    challenge: "La institución financiera operaba con sistemas legados que ralentizaban la aprobación de préstamos y la integración de nuevos servicios digitales.",
    solution: "Implementación de una arquitectura de microservicios en Azure, orquestada con Kubernetes y una estrategia de DevOps de punta a punta.",
    results: ["Reducción del 40% en tiempos de procesamiento.", "Escalabilidad automática ante picos de demanda.", "Seguridad incrementada mediante Zero Trust."]
  },
  "diagnostico-ia-salud": {
    title: "Plataforma de Diagnóstico IA",
    industry: "Salud",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200",
    challenge: "Necesidad de optimizar el triaje médico y la detección temprana de patologías mediante el análisis masivo de datos clínicos históricos.",
    solution: "Desarrollo de una plataforma propietaria basada en modelos de Machine Learning y visión por computadora integrada al flujo de trabajo médico.",
    results: ["Incremento del 25% en la precisión de diagnósticos preliminares.", "Ahorro de miles de horas hombre en revisión de datos.", "Mejora directa en la atención al paciente."]
  }
};

export default function CaseStudyPage() {
  const params = useParams();
  const slug = params.slug as string;
  const data = caseData[slug];

  if (!data) {
    return (
      <main className="min-h-screen bg-brand-navy flex flex-col items-center justify-center text-white p-6">
        <h1 className="text-4xl font-bold mb-4">Caso no encontrado</h1>
        <Link href="/casos-exito" className="text-brand-red flex items-center gap-2">
          <ArrowLeft size={20} /> Volver a Casos de Éxito
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-brand-navy">
      <Navbar />
      
      <section className="pt-40 pb-20 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <Image src={data.image} alt={data.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-brand-navy/80" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <Link href="/casos-exito" className="text-gray-400 hover:text-white flex items-center gap-2 mb-8 transition-colors">
            <ArrowLeft size={18} /> Volver
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-brand-red font-bold tracking-widest uppercase text-sm mb-4 block">{data.industry}</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-8">{data.title}</h1>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="mb-16 rounded-[40px] overflow-hidden relative aspect-[21/9] border border-white/10 shadow-2xl">
            <Image src={data.image} alt={data.title} fill className="object-cover" />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-16">
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">El Desafío</h2>
                <p className="text-gray-400 text-lg leading-relaxed">{data.challenge}</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Nuestra Solución</h2>
                <p className="text-gray-400 text-lg leading-relaxed">{data.solution}</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white/5 p-8 rounded-3xl border border-white/5">
                <h3 className="text-xl font-bold text-white mb-6 italic">Resultados Clave</h3>
                <div className="space-y-6">
                  {data.results.map((res: string, i: number) => (
                    <div key={i} className="flex gap-4 items-start">
                      <div className="p-2 bg-brand-red/10 rounded-lg text-brand-red">
                        <TrendingUp size={20} />
                      </div>
                      <p className="text-gray-300 text-sm">{res}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-brand-red p-8 rounded-3xl text-white">
                <h3 className="text-xl font-bold mb-4">¿Busca resultados similares?</h3>
                <p className="text-white/80 text-sm mb-6">Hablemos sobre cómo podemos aplicar estas tecnologías en su organización.</p>
                <Link href="/contacto" className="block text-center bg-brand-navy text-white px-6 py-3 rounded-xl font-bold hover:bg-brand-navy/80 transition-all">
                  Contactar ahora
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
