"use client";

import Link from "next/link";
import Image from "next/image";
import { Linkedin, Twitter, Github, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-navy border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="relative h-12 w-48 block mb-8">
              <Image src="/logo.png" alt="ITZ Logo" fill className="object-contain" />
            </Link>
            <p className="text-gray-400 leading-relaxed mb-8">
              Impulsando la transformación digital de empresas líderes con soluciones tecnológicas de grado empresarial, seguridad y enfoque estratégico.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-brand-red transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-brand-red transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-brand-red transition-colors">
                <Github size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Servicios</h4>
            <ul className="space-y-4">
              <li><Link href="/servicios/desarrollo-software" className="text-gray-400 hover:text-brand-red transition-colors">Desarrollo a Medida</Link></li>
              <li><Link href="/servicios/nube-it" className="text-gray-400 hover:text-brand-red transition-colors">Cloud Computing</Link></li>
              <li><Link href="/servicios/devops" className="text-gray-400 hover:text-brand-red transition-colors">DevOps & Automatización</Link></li>
              <li><Link href="/servicios/data-ai" className="text-gray-400 hover:text-brand-red transition-colors">Data & AI</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Empresa</h4>
            <ul className="space-y-4">
              <li><Link href="/nosotros" className="text-gray-400 hover:text-brand-red transition-colors">Quiénes Somos</Link></li>
              <li><Link href="/productos" className="text-gray-400 hover:text-brand-red transition-colors">Productos</Link></li>
              <li><Link href="/casos-exito" className="text-gray-400 hover:text-brand-red transition-colors">Casos de Éxito</Link></li>
              <li><Link href="/contacto" className="text-gray-400 hover:text-brand-red transition-colors">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-400">
                <Mail size={16} className="text-brand-red" />
                support@itzinternational.com
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone size={16} className="text-brand-red" />
                829-344-6673
              </li>
              <li className="text-xs text-gray-500 mt-6 leading-relaxed">
                Santo Domingo, República Dominicana.<br />
                Sede Central para Latinoamérica y el Caribe.
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} ITZ International. Todos los derechos reservados.
          </p>
          <div className="flex gap-8 text-sm text-gray-500">
            <Link href="#" className="hover:text-white transition-colors">Privacidad</Link>
            <Link href="#" className="hover:text-white transition-colors">Términos</Link>
            <Link href="#" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
