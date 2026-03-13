import ServiceLayout from "@/components/ServiceLayout";

export default function Page() {
  return (
    <ServiceLayout 
      title="Infraestructura & Redes"
      subtitle="Cimientos Digitales Sólidos"
      description="Diseñamos e instalamos infraestructuras de red de alto rendimiento que soportan las operaciones críticas de su negocio con máxima confiabilidad."
      benefits={[
        "Conectividad ininterrumpida de alta velocidad.",
        "Infraestructura escalable que crece con su empresa.",
        "Certificación de cableado para garantizar estándares internacionales."
      ]}
      features={[
        "Instalación de Servidores Físicos y Virtuales",
        "Cableado Estructurado (Voz, Datos, Video)",
        "Configuración de Redes WiFi Empresariales",
        "Interconexión de Oficinas (VPN)",
        "Sistemas de Respaldo de Energía (UPS)",
        "Diseño, Limpieza y Organización de Racks"
      ]}
    />
  );
}
