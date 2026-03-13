"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { name: "Inicio", href: "/" },
  { name: "Nosotros", href: "/nosotros" },
  { 
    name: "Servicios", 
    href: "/servicios",
    subLinks: [
      { name: "Outsourcing & Soporte TI", href: "/servicios/outsourcing" },
      { name: "Infraestructura & Redes", href: "/servicios/infraestructura" },
      { name: "Desarrollo de Software & Apps", href: "/servicios/desarrollo-software" },
      { name: "Ciberseguridad & Protección", href: "/servicios/ciberseguridad" },
      { name: "Telefonía IP & Call Center", href: "/servicios/telefonia-ip" },
      { name: "Automatización & IA (Power BI)", href: "/servicios/automatizacion-ia" },
      { name: "Seguridad Electrónica & Domótica", href: "/servicios/seguridad-electronica" },
      { name: "Cloud & Migración", href: "/servicios/nube-it" },
    ]
  },
  { name: "Productos", href: "/productos" },
  { name: "Casos de éxito", href: "/casos-exito" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-brand-navy/90 backdrop-blur-md py-4 shadow-xl" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="relative h-14 w-52">
          {/* Logo element - assuming logo.png is in public/ */}
          <Image 
            src="/logo.png" 
            alt="ITZ International Logo" 
            fill 
            className="object-contain"
            priority
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <div key={link.name} className="group relative">
              <Link 
                href={link.href}
                className="text-gray-300 hover:text-brand-red font-medium transition-colors flex items-center gap-1"
              >
                {link.name}
                {link.subLinks && <ChevronDown size={14} />}
              </Link>
              
              {link.subLinks && (
                <div className="absolute top-full left-0 mt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <div className="bg-brand-blue/95 backdrop-blur-lg border border-white/10 rounded-xl overflow-hidden shadow-2xl p-2">
                    {link.subLinks.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        className="block px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-brand-red rounded-lg transition-all"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <Link 
            href="/contacto"
            className="bg-brand-red hover:bg-brand-red/90 text-white px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-brand-red/20"
          >
            Solicitar asesoría
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 bg-brand-navy z-40 transition-transform duration-500 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex flex-col h-full pt-24 px-8 space-y-6">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-2xl font-bold text-white hover:text-brand-red transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            href="/contacto"
            className="bg-brand-red text-white py-4 text-center rounded-xl font-bold text-xl"
            onClick={() => setIsOpen(false)}
          >
            Solicitar asesoría
          </Link>
        </div>
      </div>
    </nav>
  );
}
