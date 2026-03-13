"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = React.useState(false);
  const phoneNumber = "8293446673";
  const message = "Hola ITZ International, necesito información sobre sus servicios.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-brand-navy border border-white/10 rounded-3xl shadow-2xl p-6 w-72 mb-2 backdrop-blur-xl bg-opacity-95"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center text-white font-bold">
                  ITZ
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-brand-navy rounded-full" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">Soporte ITZ</h4>
                <p className="text-green-500 text-xs font-medium">En línea ahora</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Hola 👋 ¿En qué podemos ayudarte hoy? Nuestro equipo de expertos está listo para asesorarte.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-green-500/20"
            >
              <MessageCircle size={18} />
              Iniciar Chat
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`relative p-4 rounded-full shadow-2xl transition-all duration-300 ${
          isOpen ? "bg-white text-brand-navy" : "bg-brand-red text-white"
        }`}
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
        
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-brand-navy animate-pulse" />
        )}
        
        {/* Decorative Ring */}
        <span className={`absolute inset-[-4px] rounded-full border-2 border-brand-red/20 pointer-events-none ${!isOpen ? "animate-ping" : ""}`} />
      </motion.button>
    </div>
  );
}
