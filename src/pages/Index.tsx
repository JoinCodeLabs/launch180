import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SocialProof from "@/components/SocialProof";
import WhoItsFor from "@/components/WhoItsFor";
import Timeline from "@/components/Timeline";
import Comparison from "@/components/Comparison";
import HowItWorks from "@/components/HowItWorks";
import ProgramDetails from "@/components/ProgramDetails";
import Mentors from "@/components/Mentors";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <SocialProof />
      <WhoItsFor />
      <Timeline />
      <Comparison />
      <HowItWorks />
      <ProgramDetails />
      <Mentors />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
