import Image from "next/image";
import { AssistantDemo } from "@/components/services/AssistantDemo";
import { AiBuildDemo } from "@/components/services/AiBuildDemo";
import { RoleDemo } from "@/components/services/RoleDemo";
import { StoreDemo } from "@/components/services/StoreDemo";
import { CheckIcon } from "@/components/icons";

const layers = [
  { name: "Screens", tools: "React, Next.js", bars: ["90%", "60%"] },
  { name: "API", tools: "Node, Express", bars: ["70%", "85%"] },
  { name: "Database", tools: "MongoDB", bars: ["100%", "100%"] },
];

const messages = [
  {
    from: "WhatsApp",
    icon: "/icons/whatsapp.svg",
    text: "Is the 1 kg bag in stock?",
    time: "Now",
  },
  { from: "Meta", icon: "/icons/meta.svg", text: "Ad spend today: $312", time: "5 min" },
  {
    from: "WhatsApp",
    icon: "/icons/whatsapp.svg",
    text: "Can you ship to London?",
    time: "12 min",
  },
];

const server = ["Docker", "Domain", "SSL", "Daily backup"];

function Intro({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export function Services() {
  return (
    <section className="band" id="services">
      <div className="in">
        <h2>What I can build for you</h2>
        <p>
          I build with AI tools every day and check every line myself. Try the small demos;
          they use sample data.
        </p>
        <ul className="bn">
          <li className="a">
            <Intro
              title="Full stack web apps"
              text="A complete product: screens, API, database, login and roles, built by one person."
            />
            <div className="lay3">
              {layers.flatMap((layer, i) => [
                i > 0 && <i key={`${layer.name}-line`} />,
                <div key={layer.name}>
                  <b>{layer.name}</b>
                  <span>{layer.tools}</span>
                  <div className="viz">
                    {layer.bars.map((width, k) => (
                      <em key={k} style={{ width }} />
                    ))}
                  </div>
                </div>,
              ])}
            </div>
          </li>
          <li className="b">
            <Intro
              title="Online stores"
              text="Every size or colour gets its own price and live stock."
            />
            <StoreDemo />
          </li>
          <li className="c">
            <Intro
              title="Dashboards"
              text="Each person sees only what their role allows."
            />
            <RoleDemo />
          </li>
          <li className="d">
            <Intro
              title="Built with AI, checked by me"
              text="AI writes the first draft fast. I review, test and ship it, so you get the speed without the bugs."
            />
            <AiBuildDemo />
          </li>
          <li className="b">
            <Intro
              title="Meta API integrations"
              text="Ad accounts and customer messages inside your own dashboard."
            />
            <div className="msgs">
              {messages.map((message) => (
                <div key={message.text}>
                  <Image src={message.icon} alt={message.from} width={28} height={28} />
                  <p>{message.text}</p>
                  <span>{message.time}</span>
                </div>
              ))}
            </div>
          </li>
          <li className="c">
            <Intro
              title="Cloud and deployment"
              text="Your app online, with notes so your team can run it."
            />
            <ul className="srv">
              {server.map((item) => (
                <li key={item}>
                  {item}
                  <b>
                    <CheckIcon />
                    Ready
                  </b>
                </li>
              ))}
            </ul>
          </li>
          <li className="b">
            <Intro
              title="AI features"
              text="An assistant that answers customers from your own data."
            />
            <AssistantDemo />
          </li>
        </ul>
        <div className="ask">
          <p>Need something that is not here?</p>
          <a className="btn" href="#contact">
            Ask me about it
          </a>
        </div>
      </div>
    </section>
  );
}
