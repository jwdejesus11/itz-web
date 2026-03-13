import ServiceLayout from "@/components/ServiceLayout";

export default function Page() {
  return (
    <ServiceLayout 
      title="Servicios Manejados"
      subtitle="Soporte VIP"
      description="Nos convertimos en su equipo de TI extendido, encargándonos del mantenimiento, soporte y evolución de sus sistemas para que usted se enfoque en innovar."
      benefits={[
        "Acceso inmediato a expertos en múltiples tecnologías.",
        "SLA garantizado para tiempos de respuesta críticos.",
        "Reducción de costos de contratación y capacitación."
      ]}
      features={[
        "Help Desk Corporativo",
        "Parcheo Automatizado",
        "Gestión de Activos",
        "Soporte On-Site & Remoto",
        "Consultoría Trimestral",
        "Prevención de Incidentes"
      ]}
    />
  );
}
