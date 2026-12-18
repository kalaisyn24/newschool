import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";
import { homeMetadata } from "@/lib/site/metadata";

export function generateMetadata(): Promise<Metadata> {
  return homeMetadata("ru");
}

export default function Page() {
  return <HomePage locale="ru" />;
}
