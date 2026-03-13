import ServiceLayout from "@/components/ServiceLayout";

export default function Page() {
  return (
    <ServiceLayout 
      title="Data & AI"
      subtitle="Inteligencia Estratégica"
      description="Convertimos sus datos en activos valiosos mediante analítica avanzada e Inteligencia Artificial, permitiendo una toma de decisiones basada en realidades."
      benefits={[
        "Visualización interactiva de KPIs críticos.",
        "Automatización de procesos mediante GenAI.",
        "Predicción de tendencias de mercado."
      ]}
      features={[
        "BI & Analítica (Power BI)",
        "Modelos LLM Custom",
        "Data Engineering & SQL",
        "Machine Learning",
        "NLP & Procesamiento Voz",
        "Estrategia de Datos AI"
      ]}
    />
  );
}
