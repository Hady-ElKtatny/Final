import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { ElevatorPitch } from "@/components/elevator-pitch";
import { Portfolio } from "@/components/portfolio";
import { Experience } from "@/components/experience";
import { Contact } from "@/components/contact";
import { CVParser } from "@/components/cv-parser";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { profileData, portfolioData, workExperience, education, volunteerExperience } from "@/lib/data";

const sections = [
  { id: 'about', name: 'About' },
  { id: 'pitch', name: 'Pitch' },
  { id: 'portfolio', name: 'Portfolio' },
  { id: 'experience', name: 'Experience' },
  { id: 'contact', name: 'Contact' },
];

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header sections={sections} name={profileData.name} />
      <main className="flex-1">
        <Hero data={profileData} />
        
        <div className="container mx-auto max-w-5xl px-4">
          <About id="about" bio={profileData.bioMarkdown} />
          <ElevatorPitch id="pitch" videoUrl={profileData.elevatorPitch.youtubeUrl} />
          <Portfolio id="portfolio" items={portfolioData} />
          <Experience id="experience" work={workExperience} education={education} volunteer={volunteerExperience} />
          <Contact id="contact" />

          <section id="admin" className="py-16 sm:py-24">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-2xl font-bold text-center">Admin: CV Insights Tool</AccordionTrigger>
                <AccordionContent>
                  <CVParser />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Hady Mostafa. All rights reserved.
      </footer>
    </div>
  );
}
