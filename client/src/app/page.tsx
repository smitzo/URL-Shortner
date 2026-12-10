import type { Metadata } from "next";
import { LandingPage } from "@/features/landing/landing-page";

export const metadata: Metadata = {
  title: { absolute: "Shortner · Short links, QR codes and click analytics" },
  description: "Shorten links, make free print-ready QR codes and follow every click, with unsafe destinations blocked before they redirect."
};

export default function HomePage() {
  return <LandingPage />;
}
