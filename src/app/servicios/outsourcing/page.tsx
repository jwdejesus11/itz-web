import ServiceLayout from "@/components/ServiceLayout";

export default function Page() {
  return (
    <ServiceLayout 
      title="Outsourcing & Soporte"
      subtitle="Socio Tecnológico Estratégico"
      description="Externalice sus procesos de TI para reducir costos y aumentar la eficiencia. Brindamos soporte técnico especializado y mantenimiento proactivo para su infraestructura."
      benefits={[
        "Acceso a expertos certificados sin costos de reclutamiento.",
        "Soporte técnico integral 24/7/365.",
        "Mantenimiento preventivo que minimiza el tiempo de inactividad."
      ]}
      features={[
        "Soporte y Mantenimiento de Hardware",
        "Administración de Redes y Sistemas",
        "Evaluación y Asesoría Constante",
        "Consultoría TI Especializada",
        "Mantenimiento de Servidores",
        "Atención a Usuarios VIP"
      ]}
    />
  );
}
