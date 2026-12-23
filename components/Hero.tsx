import Image from "next/image";
import { HeroDemo } from "@/components/HeroDemo";
import { MainNav } from "@/components/MainNav";
import { DownloadIcon } from "@/components/icons";
import { site } from "@/data/site";

export function Hero() {
  return (
    <header id="top">
      <div className="in">
        <MainNav />
        <div className="lead">
          <div className="txt">
            <h1>I build web apps from the order button to the database.</h1>
            <p>
              I’m Saiful, a full stack web developer in Bangladesh working with React,
              Next.js, Node and MongoDB, and with AI tools every day.
            </p>
            <div className="cta">
              <a className="btn" href="#work">
                See my work
              </a>
              <a className="btn o" href="#contact">
                Contact me
              </a>
              <a className="btn o dl" href={site.resume} download>
                <DownloadIcon />
                <span>Download resume</span>
              </a>
            </div>
          </div>
          <div className="ph">
            <Image
              className="me"
              src="/images/saiful.webp"
              width={486}
              height={596}
              quality={90}
              preload
              alt="Md. Saiful in a black shirt, arms crossed, smiling"
            />
          </div>
        </div>
        <HeroDemo />
        <p className="note">
          No sound. Screens use sample data, and the code is a short example of each step.
        </p>
      </div>
    </header>
  );
}
