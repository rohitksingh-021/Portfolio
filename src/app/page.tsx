import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { CurrentFocus } from "@/components/CurrentFocus";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { GithubActivity } from "@/components/GithubActivity";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Resume } from "@/components/Resume";
import { SelectedWork } from "@/components/SelectedWork";
import { Skills } from "@/components/Skills";
import { fetchGitHubActivity } from "@/lib/github";

export const revalidate = 3600;

export default async function HomePage() {
  const githubData = await fetchGitHubActivity();

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F7F6F2] text-[#191919]">
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <About />
        <Experience />
        <Skills />
        <Achievements />
        <CurrentFocus />
        <GithubActivity initialData={githubData} />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
