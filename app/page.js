import Hero from "@/components/Hero";
import ClientLogos from "@/components/ClientLogos";
import Stats from "@/components/Stats";
import Introduce from "@/components/Introduce";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <ClientLogos />
      <Stats />
      <Introduce />
      <Testimonials />
      <FAQ />
    </div>
  );
}
