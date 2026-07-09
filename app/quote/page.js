import { Suspense } from "react";
import QuoteForm from "@/components/QuoteForm";

export const metadata = { title: "Get a Quote — Soft-Technix" };

export default function QuotePage() {
  return (
    <Suspense fallback={null}>
      <QuoteForm />
    </Suspense>
  );
}
