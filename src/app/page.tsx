import { Features } from "@/components/landing/Features";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { SampleChart } from "@/components/landing/SampleChart";
import { Waitlist } from "@/components/landing/Waitlist";
import { WhyTqqq } from "@/components/landing/WhyTqqq";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <WhyTqqq />
      <Features />
      <HowItWorks />
      <SampleChart />
      <Waitlist />
      <Footer />
    </main>
  );
}
