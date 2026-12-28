import type { Metadata } from "next";
import TakarakujiChecker from "@/src/takarakuji/TakarakujiChecker";

export const metadata: Metadata = {
  title: "Loto",
  description: "A browser-local checker for published Japan lottery results.",
  alternates: { canonical: "/takarakuji" },
  robots: { index: false },
};

export default function TakarakujiPage() {
  return <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8"><TakarakujiChecker /></main>;
}
