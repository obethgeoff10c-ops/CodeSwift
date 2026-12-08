import type { Metadata } from "next";
import { ContactPageView } from "@/components/contact/contact-page-view";

export const metadata: Metadata = {
  title: "Contact & Start a Project — CodeSwift",
  description:
    "Connect with CodeSwift via our Project Enquiry Form, WhatsApp, direct business email, or consultation booking.",
};

export default function ContactPage() {
  return <ContactPageView />;
}
