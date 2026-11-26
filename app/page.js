import Hero from "@/components/Hero";
import ExperienceSection from "@/components/sections/ExperienceSection";
import FleetSection from "@/components/sections/FleetSection";
import DestinationsSection from "@/components/sections/DestinationsSection";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <Hero />
      <ExperienceSection />
      {/* <DestinationsSection /> */}
      <FleetSection />
    </main>
  );
}