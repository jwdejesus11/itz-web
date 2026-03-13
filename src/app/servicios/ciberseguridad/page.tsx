import ServiceLayout from "@/components/ServiceLayout";

export default function Page() {
  return (
    <ServiceLayout 
      title="Ciberseguridad & Protección"
      subtitle="Defensa Integral de Activos"
      description="Protegemos su información crítica frente a las amenazas digitales más avanzadas, garantizando la integridad y disponibilidad de sus datos."
      benefits={[
        "Detección proactiva de ataques y vulnerabilidades.",
        "Continuidad operativa ante incidentes de seguridad.",
        "Cumplimiento con normativas internacionales de protección de datos."
      ]}
      features={[
        "Firewalls de Próxima Generación",
        "Antivirus y EDR de Grado Enterprise",
        "Seguridad de Mensajería y Correo",
        "Respaldos (Backup) en la Nube Automatizados",
        "Auditoría y Gestión de Identidades",
        "Plan de Recuperación ante Desastres (DRP)"
      ]}
    />
  );
}
