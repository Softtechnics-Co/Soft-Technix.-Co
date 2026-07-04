import ContactForm from "@/components/ContactForm";
import ContactInfo from "@/components/ContactInfo";
import BookCall from "@/components/BookCall";

export const metadata = { title: "Contact — Soft-Technix" };

export default function ContactPage() {
  return (
    <div>
      <ContactForm />
      <ContactInfo />
      <BookCall />
    </div>
  );
}
