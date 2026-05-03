import { TopNav } from "@/components/TopNav";
import { HeroBand } from "@/components/HeroBand";
import { FeatureCards } from "@/components/FeatureCards";
import { CodeWindowCard } from "@/components/CodeWindowCard";
import { ModelComparisonCards } from "@/components/ModelComparisonCards";
import { PricingTiers } from "@/components/PricingTiers";
import { CtaBandCoral } from "@/components/CtaBandCoral";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <TopNav />
      <main className="flex-1">
        <HeroBand />
        <FeatureCards />
        <CodeWindowCard />
        <ModelComparisonCards />
        <PricingTiers />
        <CtaBandCoral />
      </main>
      <Footer />
    </>
  );
}
