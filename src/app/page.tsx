import LoadingScreen from "@/components/effects/LoadingScreen";
import ScrollProgress from "@/components/effects/ScrollProgress";
import LuxuryCursor from "@/components/effects/LuxuryCursor";
import MouseGlow from "@/components/effects/MouseGlow";
import SectionDivider from "@/components/effects/SectionDivider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import SignatureExperience from "@/components/sections/SignatureExperience";
import FeaturedMenu from "@/components/sections/FeaturedMenu";
import InteriorGallery from "@/components/sections/InteriorGallery";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import BranchInfo from "@/components/sections/BranchInfo";
import Instagram from "@/components/sections/Instagram";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <LuxuryCursor />
      <MouseGlow />
      <Navbar />
      <main>
        <Hero />
        <SectionDivider className="py-4 md:py-8" />
        <About />
        <SectionDivider className="py-4 md:py-8" />
        <SignatureExperience />
        <SectionDivider className="py-4 md:py-8" />
        <FeaturedMenu />
        <SectionDivider className="py-4 md:py-8" />
        <InteriorGallery />
        <SectionDivider className="py-4 md:py-8" />
        <WhyChooseUs />
        <SectionDivider className="py-4 md:py-8" />
        <Testimonials />
        <SectionDivider className="py-4 md:py-8" />
        <BranchInfo />
        <SectionDivider className="py-4 md:py-8" />
        <Instagram />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
