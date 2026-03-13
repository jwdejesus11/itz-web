"use client";

import React, { useState } from "react";
import { ChevronDown, Mail, Phone, MapPin, Send, Clock } from "lucide-react";

export default function FAQAndContact() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "¿Cuánto tiempo toma una implementación típica?",
      a: "El tiempo depende de la complejidad, pero proyectos de modernización estándar suelen tomar entre 4 y 12 semanas bajo nuestra metodología ágil."
    },
    {
      q: "¿Brindan soporte 24/7 para servicios manejados?",
      a: "Sí, contamos con un Centro de Operaciones de Red (NOC) que monitorea y responde a incidentes en tiempo real 24/7/365."
    },
    {
      q: "¿Sus soluciones de IA se integran con sistemas existentes?",
      a: "Absolutamente. Diseñamos capas de integración (APIs) para conectar modelos de IA con sus ERPs, CRMs o bases de datos legadas."
    }
  ];

  return (
    <section className="py-24 bg-brand-navy" id="contacto">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-brand-red font-bold tracking-widest uppercase text-sm mb-4">Preguntas Frecuentes</h2>
            <h3 className="text-4xl font-bold text-white mb-10">Despeje sus <span className="text-gradient">Dudas</span></h3>
            
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="border-b border-white/10">
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full py-6 flex justify-between items-center text-left text-white font-bold hover:text-brand-red transition-colors"
                  >
                    {faq.q}
                    <ChevronDown className={`transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? "max-h-40 pb-6" : "max-h-0"}`}>
                    <p className="text-gray-400">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-20 p-8 rounded-3xl bg-brand-red/10 border border-brand-red/20 text-white">
              <h4 className="text-xl font-bold text-white mb-6">Información de Contacto</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-gray-300">
                    <Mail className="text-brand-red" size={20} />
                    <span className="text-sm">support@itzinternational.com</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-300">
                    <Phone className="text-brand-red" size={20} />
                    <span className="text-sm">829-344-6673</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-gray-300">
                    <Clock className="text-brand-red" size={20} />
                    <span className="text-sm">Lun - Vie: 8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-300">
                    <MapPin className="text-brand-red" size={20} />
                    <span className="text-sm">República Dominicana</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-10 rounded-3xl border border-white/5 shadow-2xl">
            <h3 className="text-3xl font-bold text-white mb-8">Inicie su <span className="text-brand-red">Transformación</span></h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Nombre Completo</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-red" placeholder="Juan Pérez" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Empresa</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-red" placeholder="Empresa S.A." />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Correo Corporativo</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-red" placeholder="juan@empresa.com" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Servicio de Interés</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-red appearance-none custom-select">
                  <option className="bg-brand-navy">Outsourcing & Soporte TI</option>
                  <option className="bg-brand-navy">Infraestructura & Redes</option>
                  <option className="bg-brand-navy">Desarrollo de Software & Apps</option>
                  <option className="bg-brand-navy">Ciberseguridad & Protección</option>
                  <option className="bg-brand-navy">Telefonía IP & Call Center</option>
                  <option className="bg-brand-navy">Automatización & IA</option>
                  <option className="bg-brand-navy">Seguridad Electrónica & Domótica</option>
                  <option className="bg-brand-navy">Cloud Computing & Migración</option>
                  <option className="bg-brand-navy">Otro</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Mensaje</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-red" placeholder="Cuéntenos sobre su proyecto..."></textarea>
              </div>
              <button className="w-full bg-brand-red py-4 rounded-xl text-white font-bold flex items-center justify-center gap-2 hover:bg-brand-red/90 transition-all shadow-xl shadow-brand-red/20">
                Enviar Solicitud
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
