import ServiceLayout from "@/components/ServiceLayout";

export default function Page() {
  return (
    <ServiceLayout 
      title="Desarrollo de Software"
      subtitle="Ingeniería a Medida"
      description="Diseñamos y construimos sistemas robustos que se integran perfectamente con su lógica de negocio existente, priorizando la escalabilidad y la seguridad enterprise."
      benefits={[
        "Reducción de deuda técnica mediante arquitecturas limpias.",
        "Aceleración de procesos internos con automatización a medida.",
        "Seguridad de datos de grado bancario en cada módulo."
      ]}
      features={[
        "Arquitecturas Microservicios",
        "Frameworks Modernos (.NET, React)",
        "Seguridad por Diseño",
        "Pruebas Automatizadas",
        "APIs de Alta Performance",
        "Mantenimiento Proactivo"
      ]}
    />
  );
}
