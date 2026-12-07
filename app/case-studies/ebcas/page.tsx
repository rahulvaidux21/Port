import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MoreCases } from "@/components/case-study/MoreCases";
import { BackToWork } from "@/components/case-study/BackToWork";
import { ComingSoon } from "@/components/case-study/ComingSoon";

export const metadata: Metadata = {
  title: "eBCAS 2.0 — Case study in progress — Rahul Vaid",
  description:
    "A national civil aviation security compliance platform. The full case study is being written.",
};

/* A holding page while the write-up is finished. */
export default function EbcasCaseStudyPage() {
  return (
    <div className="relative overflow-x-clip bg-paper">
      <Navbar />
      <main>
        <BackToWork />
        <ComingSoon
          eyebrow="Work in progress"
          title="eBCAS 2.0"
          body="A compliance platform for India's civil aviation security regulator. I designed three of its five modules: Airport Entry Permit, Manpower and Training. The full case study is still being written."
        />
        <MoreCases />
      </main>
      <Footer />
    </div>
  );
}
