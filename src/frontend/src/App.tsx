import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { StatsBar } from "./components/StatsBar";
import { BudgetSection } from "./components/BudgetSection";
import { ScamsTimeline } from "./components/ScamsTimeline";
import { GlobalComparison } from "./components/GlobalComparison";
import { SectorsSection } from "./components/SectorsSection";
import { BlackMoneySection } from "./components/BlackMoneySection";
import { MediaSection } from "./components/MediaSection";
import { SolutionsSection } from "./components/SolutionsSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <Header />
      <main>
        <HeroSection />
        <StatsBar />
        <BudgetSection />
        <ScamsTimeline />
        <GlobalComparison />
        <SectorsSection />
        <BlackMoneySection />
        <MediaSection />
        <SolutionsSection />
      </main>
      <Footer />
    </div>
  );
}
