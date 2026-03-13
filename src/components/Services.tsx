"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Code2, 
  Globe, 
  Terminal, 
  Cloud, 
  ShieldCheck, 
  Zap, 
  MonitorSmartphone, 
  Database,
  ChevronRight,
  Headphones,
  Server,
  Network,
  Lock,
  PhoneCall,
  Cctv,
  Cpu,
  Unplug
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Outsourcing & Soporte",
    description: "Externalización de funciones TI, soporte técnico 24/7 y mantenimiento de hardware.",
    benefits: ["Soporte Multiplataforma", "Mantenimiento Preventivo", "NOC/SOC"],
    icon: <Headphones className="text-brand-red" size={32} />,
    href: "/servicios/outsourcing"
  },
  {
    title: "Infraestructura & Redes",
    description: "Instalación de servidores, cableado estructurado, redes WiFi y VPN empresariales.",
    benefits: ["Alta Disponibilidad", "Cableado Certificado", "Switches Enterprise"],
    icon: <Network className="text-brand-red" size={32} />,
    href: "/servicios/infraestructura"
  },
  {
    title: "Desarrollo de Software",
    description: "Aplicaciones web, móviles y desarrollo a la medida para procesos críticos.",
    benefits: ["Apps Nativas/Híbridas", "Sistemas VIP", "UX Centrada"],
    icon: <Code2 className="text-brand-red" size={32} />,
    href: "/servicios/desarrollo-software"
  },
  {
    title: "Ciberseguridad",
    description: "Protección contra amenazas, firewalls, antivirus y planes de continuidad operativa.",
    benefits: ["Prevención de Intrusos", "Respaldo de Datos", "Auditoría de Seguridad"],
    icon: <Lock className="text-brand-red" size={32} />,
    href: "/servicios/ciberseguridad"
  },
  {
    title: "Telefonía IP",
    description: "Centrales telefónicas IP, Call Center, sistemas IVR e integración tecnológica.",
    benefits: ["Voz sobre IP (VoIP)", "Marcadores Predictivos", "Costo Optimizado"],
    icon: <PhoneCall className="text-brand-red" size={32} />,
    href: "/servicios/telefonia-ip"
  },
  {
    title: "Automatización & IA",
    description: "RPA (Automatización de Procesos), Power BI y modelos de Inteligencia Artificial.",
    benefits: ["Dashboards Inteligentes", "Eficiencia Operativa", "Data Science"],
    icon: <Database className="text-brand-red" size={32} />,
    href: "/servicios/automatizacion-ia"
  },
  {
    title: "Seguridad Electrónica",
    description: "Instalación de cámaras, controles de acceso y domótica inteligente.",
    benefits: ["Monitoreo Remoto", "Control Biométrico", "Hogares Inteligentes"],
    icon: <Cctv className="text-brand-red" size={32} />,
    href: "/servicios/seguridad-electronica"
  },
  {
    title: "Cloud Computing",
    description: "Migración a la nube (Azure, AWS, GCP) y gestión de servicios IT cloud.",
    benefits: ["Cloud Híbrida", "Backup Empresarial", "Escalabilidad"],
    icon: <Cloud className="text-brand-red" size={32} />,
    href: "/servicios/nube-it"
  }
];

export default function Services() {
  return (
    <section className="py-24 bg-brand-navy relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-red font-bold tracking-widest uppercase text-sm mb-4"
          >
            Nuestras Capacidades
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Servicios Tecnológicos de <span className="text-gradient">Grado Empresarial</span>
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Ofrecemos un portafolio integral diseñado para acelerar la transformación digital de organizaciones modernas.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group glass p-8 rounded-2xl hover:bg-white/5 transition-all duration-300 border border-white/5 hover:border-brand-red/30 flex flex-col justify-between"
            >
              <div>
                <div className="mb-6 p-4 bg-white/5 rounded-2xl inline-block group-hover:bg-brand-red/10 transition-colors">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-4">{service.title}</h4>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-8">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="text-xs text-gray-500 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <Link 
                href={service.href}
                className="text-brand-red font-bold text-sm tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all"
              >
                MÁS INFORMACIÓN
                <ChevronRight size={16} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
