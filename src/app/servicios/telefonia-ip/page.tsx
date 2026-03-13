import ServiceLayout from "@/components/ServiceLayout";

export default function Page() {
  return (
    <ServiceLayout 
      title="Telefonía IP & Call Center"
      subtitle="Comunicaciones Unificadas"
      description="Modernice sus comunicaciones con sistemas de voz sobre IP que ofrecen funcionalidades avanzadas, reducen costos y mejoran la atención al cliente."
      benefits={[
        "Reducción significativa en facturación telefónica.",
        "Movilidad total: su extensión en cualquier dispositivo.",
        "Analítica avanzada de llamadas para toma de decisiones."
      ]}
      features={[
        "Centrales Telefónicas IP (PBX Virtual)",
        "Soluciones de Call & Contact Center",
        "Marcadores Predictivos (Turbo Cobros)",
        "Sistemas IVR Multipropósito",
        "Integración con CRM y ERP",
        "Grabación de Llamadas y Auditoría"
      ]}
    />
  );
}
