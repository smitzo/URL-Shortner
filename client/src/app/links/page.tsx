import type { Metadata } from "next";
import { LinkDashboard } from "@/features/links/link-dashboard";

export const metadata: Metadata = {
  title: "Links",
  description: "Create short links, tag them and open their click analytics."
};

export default function LinksPage() {
  return <LinkDashboard />;
}
