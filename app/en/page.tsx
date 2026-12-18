import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";
import { homeMetadata } from "@/lib/site/metadata";

export function generateMetadata(): Promise<Metadata> {
  return homeMetadata("en");
}

export default function Page() {
  return <HomePage locale="en" />;
}
