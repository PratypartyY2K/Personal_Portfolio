import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RedesignSection, sectionTitles } from "@/components/portfolio-redesign";
import { portfolioRedesign } from "@/lib/portfolio-redesign";

type PageProps = { params: Promise<{ section: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return portfolioRedesign
    ? Object.keys(sectionTitles).map((section) => ({ section }))
    : [];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { section } = await params;
  if (!portfolioRedesign || !Object.hasOwn(sectionTitles, section)) notFound();
  return { title: `${sectionTitles[section as keyof typeof sectionTitles]} | Pratyush Kumar` };
}

export default async function SectionPage({ params }: PageProps) {
  const { section } = await params;
  if (!portfolioRedesign || !Object.hasOwn(sectionTitles, section)) notFound();
  return <RedesignSection section={section as keyof typeof sectionTitles} />;
}
