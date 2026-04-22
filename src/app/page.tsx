import { BackgroundPaths } from "@/components/ui/background-paths";
import { Navbar } from "@/components/sections/navbar";
import { Services } from "@/components/sections/services";
import { Projects } from "@/components/sections/projects";
import { ContactCTA } from "@/components/sections/contact-cta";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-black text-black dark:text-white selection:bg-yellow-500 selection:text-white">
      <Navbar />
      <BackgroundPaths title="Web Developer" />
      <Services />
      <Projects />
      <ContactCTA />
    </main>
  );
}
