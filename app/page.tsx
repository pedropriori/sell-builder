import { HeroSection } from "@/components/landing-page/hero-section"
import { HowItWorks } from "@/components/landing-page/how-it-works"
import { WhyItExists } from "@/components/landing-page/why-it-exists"
import { SocialProof } from "@/components/landing-page/social-proof"
import { PricingSection } from "@/components/landing-page/pricing-section"
import { ManifestoSection } from "@/components/landing-page/manifesto-section"
import { FinalCTA } from "@/components/landing-page/final-cta"
import { FAQSection } from "@/components/landing-page/faq-section"
import { Footer } from "@/components/landing-page/footer"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen font-sans selection:bg-blue-500/30">
      <main className="flex-1">
        <HeroSection />
        <HowItWorks />
        <WhyItExists />
        <SocialProof />
        <PricingSection />
        <ManifestoSection />
        <FinalCTA />
        <FAQSection />
      </main>
      <Footer />

      {/* Sticky Mini CTA (mocked behavior or just fixed bottom right) */}
      <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-1000 hidden md:block">
        <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-blue-500/30 transition-all hover:scale-105">
          COMEÇAR A CRIAÇÃO
        </button>
      </div>
    </div>
  )
}
