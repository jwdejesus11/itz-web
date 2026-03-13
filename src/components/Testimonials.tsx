"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      text: "La implementación de Azure y la modernización de nuestras aplicaciones con ITZ International transformó nuestra eficiencia operativa en tiempo récord.",
      author: "Director de TI",
      company: "Corporación Financiera Líder",
      editable: true
    },
    {
      text: "Su enfoque consultivo nos permitió no solo migrar a la nube, sino rediseñar procesos que ahora son 100% digitales y escalables.",
      author: "CEO",
      company: "Grupo Industrial Regional",
      editable: true
    }
  ];

  return (
    <section className="py-24 bg-brand-navy border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-brand-red font-bold tracking-widest uppercase text-sm mb-4">La Voz de Nuestros Clientes</h2>
          <h3 className="text-4xl font-bold text-white">Casos que Hablan por <span className="text-gradient">Nosotros</span></h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((test, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white/5 p-10 rounded-3xl border border-white/5 relative"
            >
              <Quote className="text-brand-red mb-6" size={40} />
              <p className="text-xl text-gray-300 mb-8 leading-relaxed italic">
                "{test.text}"
              </p>
              <div>
                <span className="block text-white font-bold">{test.author}</span>
                <span className="text-sm text-gray-500">{test.company}</span>
              </div>
              {test.editable && (
                <div className="absolute top-4 right-4 text-[10px] text-gray-700 uppercase font-bold tracking-tighter">
                  Testimonio Editable
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
