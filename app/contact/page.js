import ContactForm from "@/components/ContactForm";
import ContactInfo from "@/components/ContactInfo";
import BookCall from "@/components/BookCall";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Soft-Technix in Karachi, Pakistan for your next web, mobile, or software project. WhatsApp, email, and phone available.",
  keywords: ["contact software house Karachi", "hire web developer Pakistan"],
};

export default function ContactPage() {
  return (
    <div>
      <ContactForm />
      <ContactInfo />
      <BookCall />
    </div>
  );
}
