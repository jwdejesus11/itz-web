import ServiceLayout from "@/components/ServiceLayout";

export default function Page() {
  return (
    <ServiceLayout 
      title="DevOps"
      subtitle="Agilidad Operativa"
      description="Implementamos una cultura de automatización y monitoreo que permite ciclos de entrega de software más rápidos, seguros y predecibles."
      benefits={[
        "Reducción drástica del tiempo de salida al mercado.",
        "Detección temprana y resolución ultra-rápida de fallos.",
        "Infraestructura escalable que crece con su demanda."
      ]}
      features={[
        "Pipelines CI/CD",
        "Docker & Kubernetes",
        "Infraestructura como Código",
        "Monitoreo 24/7",
        "Seguridad Automatizada",
        "Cloud Governance"
      ]}
    />
  );
}
