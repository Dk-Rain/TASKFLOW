import { AnimatedSection } from "@/components/shared/animated-section";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { Testimonials } from "@/components/landing/testimonials";
import { Pricing } from "@/components/landing/pricing";
import { Footer } from "@/components/landing/footer";
import { AiDemo } from "@/components/landing/ai-demo";

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <AnimatedSection id="features" className="py-12 md:py-24 lg:py-32">
          <Features />
        </AnimatedSection>
        <AnimatedSection id="ai-demo" className="py-12 md:py-24 lg:py-32 bg-card/50">
           <AiDemo />
        </AnimatedSection>
        <AnimatedSection id="testimonials" className="py-12 md:py-24 lg:py-32">
          <Testimonials />
        </AnimatedSection>
        <AnimatedSection id="pricing" className="py-12 md:py-24 lg:py-32 bg-card/50">
          <Pricing />
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
}
