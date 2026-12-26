import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact", description: "Send me a message." };

export default function ContactPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Contact</h1>
      <ContactForm />
    </>
  );
}
