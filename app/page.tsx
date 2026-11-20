import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Benefits from "@/components/Benefits";
import Process from "@/components/Process";
import CTAForm from "@/components/CTAForm";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <><Header /><main><Hero /><Problem /><Benefits /><Process /><CTAForm /></main></>;
}
