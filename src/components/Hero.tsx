"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-navy">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/hero-bg.png" 
          alt="Tech background" 
          fill 
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/85 to-transparent" />
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-brand-red/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-red text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
              </span>
              Liderando la Transformación Digital
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-white mb-8 leading-[1.1] tracking-tight"
          >
            Elevando su visión empresarial con <span className="text-brand-red">Tecnología de Élite.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed"
          >
            Somos expertos en convertir desafíos tecnológicos en ventajas competitivas. Soluciones robustas en la nube, desarrollo a medida e Inteligencia Artificial para las empresas del mañana.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/contacto"
              className="group bg-brand-red hover:bg-brand-red/90 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-2xl shadow-brand-red/20"
            >
              Hablar con un experto
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/servicios"
              className="group bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
            >
              Ver servicios
              <ArrowRight size={20} className="text-gray-500 group-hover:text-white transition-colors" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-16 pt-8 border-t border-white/5 flex flex-wrap gap-8 items-center"
          >
            <div className="flex flex-col">
              <span className="text-white font-bold text-2xl">99%</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest">Satisfacción</span>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-white font-bold text-2xl">+500</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest">Proyectos</span>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-white font-bold text-2xl">24/7</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest">Soporte IT</span>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Floating Visual Element */}
      <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-[600px] z-10 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="relative w-full h-full"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-red/10 rounded-full blur-[100px]" />
          <Image 
            src="/dashboard.png" 
            alt="ITZ Dashboard Preview" 
            width={700}
            height={450}
            className="rounded-[40px] shadow-2xl border border-white/10 rotate-[-4deg] translate-x-20 hover:rotate-0 transition-transform duration-700"
          />
        </motion.div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-gradient-to-l from-brand-red/5 to-transparent pointer-events-none" />
    </section>
  );
}
