import Techstack from "@/components/Techstack";
import ServicesHeading from "@/components/ServicesHeading";

export const metadata = { title: "Services — Soft-Technix" };

export default function ServicesPage() {
  return (
    <div className="px-4 pt-10 pb-16">
      <ServicesHeading />
      <Techstack />
    </div>
  );
}
