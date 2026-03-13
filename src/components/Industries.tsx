"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Building2, 
  Stethoscope, 
  Landmark, 
  ShoppingCart, 
  GraduationCap, 
  Factory, 
  Radio 
} from "lucide-react";

const industries = [
  { name: "Salud", icon: <Stethoscope size={40} /> },
  { name: "Finanzas", icon: <Landmark size={40} /> },
  { name: "Retail", icon: <ShoppingCart size={40} /> },
  { name: "Educación", icon: <GraduationCap size={40} /> },
  { name: "Manufactura", icon: <Factory size={40} /> },
  { name: "Gobierno", icon: <Building2 size={40} /> },
  { name: "Medios", icon: <Radio size={40} /> },
];

const technologies = [
  "Azure", "Microsoft 365", "Power Platform", ".NET", "React", "Node.js", "Python", "SQL", "OpenAI / AI"
];

export default function Industries() {
  return (
    <section className="py-24 bg-brand-navy border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-brand-red font-bold tracking-widest uppercase text-sm mb-4">Experiencia Multisectorial</h2>
          <h3 className="text-4xl font-bold text-white">Industrias que <span className="text-gradient">Transformamos</span></h3>
        </div>

        <div className="flex flex-wrap justify-center gap-10 opacity-60">
          {industries.map((ind) => (
            <div key={ind.name} className="flex flex-col items-center gap-4 group">
              <div className="text-gray-400 group-hover:text-brand-red transition-colors">
                {ind.icon}
              </div>
              <span className="text-gray-500 font-medium group-hover:text-white">{ind.name}</span>
            </div>
          ))}
        </div>

        <div className="mt-32">
          <div className="bg-white/5 p-12 rounded-[32px] border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Building2 size={120} className="text-white" />
            </div>
            
            <div className="relative z-10">
              <h4 className="text-2xl font-bold text-white mb-10 text-center lg:text-left">Ecosistema Tecnológico de Vanguardia</h4>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                {technologies.map((tech) => (
                  <span 
                    key={tech} 
                    className="px-6 py-2 bg-brand-navy rounded-full border border-white/10 text-gray-400 text-sm font-semibold hover:border-brand-red hover:text-white transition-all cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
