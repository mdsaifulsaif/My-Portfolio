import { Experience } from "@/components/Experience";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Services } from "@/components/Services";
import { Tools } from "@/components/Tools";
import { Work } from "@/components/Work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <main>
        <Work />
        <Skills />
        <Services />
        <Tools />
        <Experience />
        <Faq />
      </main>
    </>
  );
}
