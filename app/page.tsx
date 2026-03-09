import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import PhotoSection from "@/components/PhotoSection";
import StatsGrid from "@/components/StatsGrid";
import LamboSection from "@/components/LamboSection";
import Ventures from "@/components/Ventures";
import YouTubeSection from "@/components/YouTubeSection";
import MediaSection from "@/components/MediaSection";
import LinktreeSection from "@/components/LinktreeSection";
import SocialLinks from "@/components/SocialLinks";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-[#080808] pb-16 md:pb-0">
      <Hero />
      <Marquee />
      <About />
      <PhotoSection />
      <StatsGrid />
      <LamboSection />
      <Ventures />
      <YouTubeSection />
      <MediaSection />
      <LinktreeSection />
      <SocialLinks />
      <Footer />
    </main>
  );
}
