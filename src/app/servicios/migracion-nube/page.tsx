import ServiceLayout from "@/components/ServiceLayout";

export default function Page() {
  return (
    <ServiceLayout 
      title="Migración a la Nube"
      subtitle="Evolución Digital"
      description="Transicionamos sus cargas de trabajo desde servidores locales hacia la nube de forma segura, minimizando el tiempo de inactividad y modernizando su arquitectura."
      benefits={[
        "Modernización de aplicaciones legadas.",
        "Seguridad de datos mejorada durante y después.",
        "Escalabilidad instantánea sin inversión en hardware."
      ]}
      features={[
        "Evaluación de Preparación",
        "Migración Lift-and-Shift",
        "Refactorización para Cloud",
        "Migración de DB Masiva",
        "Azure / AWS / GCP Expert",
        "Optimización Post-Migración"
      ]}
    />
  );
}
