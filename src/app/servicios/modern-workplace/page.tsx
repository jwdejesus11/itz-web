import ServiceLayout from "@/components/ServiceLayout";

export default function Page() {
  return (
    <ServiceLayout 
      title="Modern Workplace"
      subtitle="Colaboración Total"
      description="Empoderamos a su fuerza laboral con herramientas modernas de colaboración y comunicación, permitiendo un trabajo remoto seguro y altamente productivo."
      benefits={[
        "Productividad aumentada mediante Microsoft 365.",
        "Seguridad de endpoints y dispositivos móviles.",
        "Colaboración en tiempo real sin barreras físicas."
      ]}
      features={[
        "Despliegue de M365",
        "Seguridad con Intune",
        "Teams Enterprise",
        "SharePoint & OneDrive",
        "Gobernanza de Datos",
        "Adopción Tecnológica"
      ]}
    />
  );
}
