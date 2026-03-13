"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, FileSearch, Sparkles, CheckCircle2 } from "lucide-react";
import Image from "next/image";

const products = [
  {
    id: "hr-portal",
    name: "ITZ Core",
    tagline: "Portal de Gestión Humana",
    description: "Una plataforma centralizada para RRHH que automatiza desde la nómina hasta la gestión integral del talento, eliminando la fragmentación de procesos.",
    icon: <Users className="text-white" size={32} />,
    problem: "Procesos internos fragmentados y falta de autoservicio.",
    benefits: ["Autoservicio del empleado", "Automatización de nómina", "Gestión de KPI de desempeño"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800", // Representative tech image
  },
  {
    id: "media-management",
    name: "ITZ Insight",
    tagline: "Gestión Inteligente de Multimedia",
    description: "Repositorio inteligente con búsqueda semántica y etiquetado automático mediante IA, diseñado para el manejo eficiente de activos digitales masivos.",
    icon: <FileSearch className="text-white" size={32} />,
    problem: "Dificultad para organizar y buscar grandes volúmenes de activos.",
    benefits: ["Búsqueda semántica por IA", "Etiquetado automático", "Escalabilidad ilimitada"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800", // Representative AI/Data image
  }
];

export default function Products() {
  return (
    <section className="py-24 bg-brand-navy">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-white">
          <div className="max-w-2xl">
            <h2 className="text-brand-red font-bold tracking-widest uppercase text-sm mb-4">Soluciones de Software</h2>
            <h3 className="text-4xl md:text-5xl font-bold">Nuestros Productos <span className="text-gradient">Propietarios</span></h3>
          </div>
          <p className="text-gray-400 max-w-sm">
            Diseñamos soluciones especializadas para resolver problemas empresariales comunes con tecnología de punta.
          </p>
        </div>

        <div className="space-y-20">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col gap-12 items-center ${index % 2 !== 0 ? "md:flex-row-reverse" : "md:flex-row"}`}
            >
              <div className="flex-1 w-full">
                <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl group border border-white/5">
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent" />
                  <div className="absolute top-8 left-8 p-4 bg-brand-red/90 rounded-2xl shadow-xl">
                    {product.icon}
                  </div>
                </div>
              </div>

              <div className="flex-1 space-y-8">
                <div>
                  <h4 className="text-brand-red font-bold text-lg mb-2 flex items-center gap-2">
                    <Sparkles size={18} />
                    {product.tagline}
                  </h4>
                  <h5 className="text-4xl font-bold text-white mb-6">{product.name}</h5>
                  <p className="text-xl text-gray-400 leading-relaxed italic">
                    {product.description}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                    <span className="text-xs uppercase text-gray-500 font-bold mb-2 block">Problema que resuelve</span>
                    <p className="text-white font-medium">{product.problem}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {product.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-center gap-3">
                        <CheckCircle2 className="text-brand-red" size={20} />
                        <span className="text-gray-300 text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <button className="bg-white text-brand-navy px-8 py-3 rounded-xl font-bold hover:bg-brand-red hover:text-white transition-all transform hover:scale-105">
                    Solicitar Demo
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
