import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import ProblemSection from "@/components/ProblemSection";
import TimelineStoryScroll from "@/components/TimelineStoryScroll";
import RecommendationsSection from "@/components/RecommendationsSection";
import RiskQuiz from "@/components/RiskQuiz";
import CostSection from "@/components/CostSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main>
      <HeroSection />
      <StatsBar />
      <ProblemSection />
      <TimelineStoryScroll />
      <RecommendationsSection />
      <RiskQuiz />
      <CostSection />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
