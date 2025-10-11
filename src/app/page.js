"use client";
import Hero from "@/components/Hero";
import OfferStrip from "@/components/OfferStrip";
import Slider from "@/components/Slider";
import ScrollAnimationPanel from "@/components/ScrollAnimationPanel";
import DownloadOurApp from "@/components/DownloadOurApp";
import CalculateYourIncome from "@/components/CalculateYourIncome";
import JoinPrograms from "@/components/JoinPrograms";
import Timeline from "@/components/Timeline";
import SupportSection from "@/components/SupportSection";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col overflow-x-hidden bg-white">
      <section className="w-full">
        <Hero />
      </section>

      <section className="w-full px-4">
        <div className=" mx-auto">
          <OfferStrip />
        </div>
      </section>

      <section className="w-full px-4">
        <Slider />
      </section>

      <section className="w-full px-4 mt-10">
        <ScrollAnimationPanel />
      </section>

      <section className="w-full px-4">
        <DownloadOurApp />
      </section>

      <section className="w-full px-4">
        <CalculateYourIncome />
      </section>

      <section className="w-full px-4">
        <JoinPrograms />
      </section>

      <section className="w-full px-4">
        <Timeline />
      </section>

      <section className="w-full px-4">
        <SupportSection />
      </section>

      <section className="w-full px-4">
        <Testimonials />
      </section>
    </main>
  );
}
