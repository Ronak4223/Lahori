import { createFileRoute } from "@tanstack/react-router";
import SiteNav from "@/components/SiteNav";
import HeroSection from "@/components/sections/HeroSection";
import StorySection from "@/components/sections/StorySection";
import FlavoursSection from "@/components/sections/FlavoursSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ShopSection from "@/components/sections/ShopSection";
import SustainabilitySection from "@/components/sections/SustainabilitySection";
import FooterSection from "@/components/sections/FooterSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lahori Zeera — Apna Desi Thanda" },
      {
        name: "description",
        content:
          "The original Lahori Zeera. A cinematic luxury beverage experience — story, flavours, ingredients and shop, all in one place.",
      },
      { property: "og:title", content: "Lahori Zeera — Apna Desi Thanda" },
      {
        property: "og:description",
        content: "Bold, fizzy and absolutely refreshing. Explore the story, flavours and ingredients.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main className="relative w-full bg-background text-foreground">
      <SiteNav theme="dark" />
      <HeroSection />
      <StorySection />
      <FlavoursSection />
      <ExperienceSection />
      <ShopSection />
      <SustainabilitySection />
      <FooterSection />
    </main>
  );
}
