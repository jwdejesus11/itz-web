import ServiceLayout from "@/components/ServiceLayout";

export default function Page() {
  return (
    <ServiceLayout 
      title="Cloud & IT"
      subtitle="Infraestructura Moderna"
      description="Gestionamos su ecosistema tecnológico en la nube con un enfoque en la resiliencia, la seguridad y la optimización de costos operativos."
      benefits={[
        "Eliminación de silos de información.",
        "Continuidad de negocio garantizada ante desastres.",
        "Pago por uso optimizado para maximizar el ROI."
      ]}
      features={[
        "Nube Híbrida / Multi-cloud",
        "Backup & Disaster Recovery",
        "VDI (Escritorios Virtuales)",
        "Seguridad Perimetral",
        "Gestión de Identidades",
        "Compliance & Auditoría"
      ]}
    />
  );
}
