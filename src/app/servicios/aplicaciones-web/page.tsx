import ServiceLayout from "@/components/ServiceLayout";

export default function Page() {
  return (
    <ServiceLayout 
      title="Aplicaciones Web"
      subtitle="Ecosistemas Digitales"
      description="Creamos experiencias web de alto impacto que combinan un diseño visual impresionante con una funcionalidad impecable, optimizadas para conversión y velocidad."
      benefits={[
        "Experiencia de usuario fluida en cualquier dispositivo.",
        "Optimización SEO desde el núcleo del código.",
        "Alta disponibilidad para picos de tráfico masivo."
      ]}
      features={[
        "React & Next.js Pro",
        "Diseño Adaptive/Responsive",
        "PWA (Progressive Web Apps)",
        "Integración de CMS",
        "Web Vitals Optimization",
        "E-commerce Enterprise"
      ]}
    />
  );
}
