import { LangProvider, useLang } from "@/context/LangContext";
import { Navbar } from "@/components/Navbar";
import { HomeSection } from "@/components/sections/HomeSection";
import { SetupSection } from "@/components/sections/SetupSection";
import { PlaySection } from "@/components/sections/PlaySection";
import { DashboardSection } from "@/components/sections/DashboardSection";
import { LanguagesSection } from "@/components/sections/LanguagesSection";

const Footer = () => {
  const { tr } = useLang();
  return (
    <footer className="px-4 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-center text-sm text-muted-foreground">
      {tr.footer}
    </footer>
  );
};

const Index = () => (
  <LangProvider>
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HomeSection />
        <SetupSection />
        <PlaySection />
        <DashboardSection />
        <LanguagesSection />
      </main>
      <Footer />
    </div>
  </LangProvider>
);

export default Index;
