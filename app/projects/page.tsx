import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RedesignProjects } from "@/components/portfolio-redesign";
import { portfolioRedesign } from "@/lib/portfolio-redesign";

export const metadata: Metadata = { title: "Projects | Pratyush Kumar" };

export default function ProjectsPage() {
  if (!portfolioRedesign) notFound();
  return <RedesignProjects />;
}
