import Techstack from "@/components/Techstack";
import ServicesHeading from "@/components/ServicesHeading";

export const metadata = {
  title: "Services — Web, Mobile & Software Development",
  description:
    "Frontend and backend development, mobile apps, software development, and graphic design services from Soft-Technix in Karachi.",
  keywords: [
    "web development services Karachi",
    "mobile app development Pakistan",
    "software development company",
    "graphic design services Karachi",
  ],
};

export default function ServicesPage() {
  return (
    <div className="px-4 pt-10 pb-16">
      <ServicesHeading />
      <Techstack />
    </div>
  );
}
