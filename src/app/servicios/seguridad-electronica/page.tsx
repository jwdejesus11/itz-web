import ServiceLayout from "@/components/ServiceLayout";

export default function Page() {
  return (
    <ServiceLayout 
      title="Seguridad Electrónica & Domótica"
      subtitle="Protección y Confort Inteligente"
      description="Integramos tecnologías de monitoreo y control automatizado para garantizar la seguridad física y la eficiencia energética de sus instalaciones."
      benefits={[
        "Monitoreo constante desde cualquier parte del mundo.",
        "Control total sobre el acceso a áreas restringidas.",
        "Ahorro energético mediante automatización inteligente."
      ]}
      features={[
        "Sistemas de Videovigilancia (Cámaras HD/4K)",
        "Controles de Acceso Biométricos y RFID",
        "Domótica para Oficinas y Residencias",
        "Alarmas y Sensores Inteligentes",
        "Integración de Redes de Seguridad",
        "Monitoreo por App en Tiempo Real"
      ]}
    />
  );
}
