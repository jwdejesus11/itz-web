"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Target, Users2, Zap, Trophy, History } from "lucide-react";

const reasons = [
  {
    title: "Experiencia Comprobada",
    description: "Años liderando proyectos de alta complejidad en sectores industriales, financieros y de salud.",
    icon: <History size={24} />
  },
  {
    title: "Enfoque Consultivo",
    description: "Diseñamos la estrategia tecnológica desde cero, asegurando el retorno de inversión.",
    icon: <Target size={24} />
  },
  {
    title: "Talento Especializado",
    description: "Contamos con certificaciones elite en las tecnologías más demandadas del mercado.",
    icon: <Users2 size={24} />
  }
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-brand-navy overflow-hidden relative">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-red/5 rounded-full blur-[150px] -mr-64 -mt-32" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-brand-red font-bold tracking-widest uppercase text-sm mb-4">Nuestra Diferencia</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-8">¿Por qué las empresas líderes eligen <span className="text-brand-red">ITZ International?</span></h3>
            <p className="text-gray-400 text-lg mb-12 leading-relaxed">
              No somos solo un proveedor de software; somos su socio estratégico en la era digital. Nos obsesionamos con la calidad, la seguridad y los resultados de negocio tangibles.
            </p>

            <div className="space-y-8">
              {reasons.map((reason, index) => (
                <motion.div 
                  key={reason.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="p-3 bg-brand-red/10 rounded-xl text-brand-red">
                    {reason.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">{reason.title}</h4>
                    <p className="text-gray-400 text-sm">{reason.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6 pt-12">
                <div className="bg-white/5 p-8 rounded-3xl border border-white/5 text-center">
                  <span className="block text-4xl font-bold text-brand-red mb-2">99%</span>
                  <span className="text-xs uppercase tracking-widest text-gray-500">Satisfacción del Cliente</span>
                </div>
                <div className="bg-white/5 p-8 rounded-3xl border border-white/5 text-center">
                  <span className="block text-4xl font-bold text-white mb-2">+15</span>
                  <span className="text-xs uppercase tracking-widest text-gray-500">Años de Trayectoria</span>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white/5 p-8 rounded-3xl border border-white/5 text-center">
                  <span className="block text-4xl font-bold text-white mb-2">+50</span>
                  <span className="text-xs uppercase tracking-widest text-gray-500">Consultores Certificados</span>
                </div>
                <div className="bg-white/5 p-8 rounded-3xl border border-white/5 text-center">
                  <span className="block text-4xl font-bold text-brand-red mb-2">400+</span>
                  <span className="text-xs uppercase tracking-widest text-gray-500">Soluciones Desplegadas</span>
                </div>
              </div>
            </div>
            
            {/* Visual element placeholder */}
            <div className="absolute -z-10 bg-brand-red/10 inset-0 blur-3xl rounded-full scale-110" />
          </div>
        </div>
      </div>
    </section>
  );
}
