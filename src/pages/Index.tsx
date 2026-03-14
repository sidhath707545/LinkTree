import { Helmet } from "react-helmet-async";
import HeroSection from "@/components/HeroSection";
import FeaturedTools from "@/components/FeaturedTools";
import CategoryTools from "@/components/CategoryTools";
import TrendingTools from "@/components/TrendingTools";
import ResourcesSection from "@/components/ResourcesSection";
import SocialSection from "@/components/SocialSection";
import SubscribeSection from "@/components/SubscribeSection";
import ShareSection from "@/components/ShareSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>AIBeast — Discover the Best AI Tools in 2026</title>
        <meta name="description" content="AIBeast is the definitive directory for the next generation of AI tools. Discover trending AI tools for video, image, voice, writing, coding, and more." />
        <meta property="og:title" content="AIBeast — Discover the Best AI Tools" />
        <meta property="og:description" content="The definitive directory for the next generation of AI tools. Curated for creators, builders & innovators." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AIBeast — Discover the Best AI Tools" />
        <meta name="twitter:description" content="The definitive directory for the next generation of AI tools." />
        <link rel="canonical" href="https://aibeast.app" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "AIBeast",
            url: "https://aibeast.app",
            description: "The definitive directory for the next generation of AI tools.",
          })}
        </script>
      </Helmet>
      <main className="min-h-screen bg-background overflow-x-hidden">
        <HeroSection />
        <FeaturedTools />
        <TrendingTools />
        <CategoryTools />
        <ResourcesSection />
        <SubscribeSection />
        <SocialSection />
        <ShareSection />
        <Footer />
      </main>
    </>
  );
};

export default Index;
