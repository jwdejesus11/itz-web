import ServiceLayout from "@/components/ServiceLayout";

export default function Page() {
  return (
    <ServiceLayout 
      title="Automatización & IA"
      subtitle="Eficiencia Operativa 2.0"
      description="Optimice sus flujos de trabajo mediante la automatización de procesos repetitivos y la analítica avanzada de datos con Inteligencia Artificial."
      benefits={[
        "Eliminación de errores humanos en procesos manuales.",
        "Visualización de KPIs en tiempo real para decisiones rápidas.",
        "Aumento drástico de la productividad operativa."
      ]}
      features={[
        "Dashboards Inteligentes con Power BI",
        "Automatización Robótica de Procesos (RPA)",
        "Gestión de Bases de Datos Enterprise",
        "Analítica Predictiva y de Datos",
        "Integración de Sistemas vía API",
        "Estrategia de Inteligencia Artificial"
      ]}
    />
  );
}
