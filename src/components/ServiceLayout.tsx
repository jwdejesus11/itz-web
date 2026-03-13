"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ServicePageProps {
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  features: string[];
}

export default function ServiceLayout({ title, subtitle, description, benefits, features }: ServicePageProps) {
  return (
    <main className="min-h-screen bg-brand-navy">
      <Navbar />
      
      {/* Hero Service */}
      <section className="pt-40 pb-20 border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-red/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-brand-red font-bold tracking-widest uppercase text-sm mb-4 block">{subtitle}</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">{title}</h1>
            <p className="text-xl text-gray-400 max-w-3xl leading-relaxed">
              {description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">Beneficios Estratégicos</h2>
              <div className="space-y-6">
                {benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <CheckCircle2 className="text-brand-red mt-1" size={24} />
                    <div>
                      <h3 className="text-white font-bold text-lg">{benefit}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 p-12 rounded-[32px] border border-white/5">
              <h2 className="text-3xl font-bold text-white mb-8">Capacidades Técnicas</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {features.map((feature, i) => (
                  <li key={i} className="text-gray-400 flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="mt-12 pt-12 border-t border-white/10">
                <Link 
                  href="/contacto"
                  className="inline-flex items-center gap-2 bg-brand-red text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition-all w-full justify-center"
                >
                  Solicitar este servicio
                  <ArrowRight size={20} />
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
