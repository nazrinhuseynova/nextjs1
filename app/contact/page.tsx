import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-3xl font-bold">Contact Us</h1>
      <p className="mb-6 mt-1 text-sm text-slate-500">
        Have a question or suggestion? Send us a message.
      </p>
      <ContactForm />
    </div>
  );
}