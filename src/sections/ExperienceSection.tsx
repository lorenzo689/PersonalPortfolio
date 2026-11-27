import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TitleHeader from "../components/TitleHeader";
import GlowCard from "../components/GlowCard";
import { expCards } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const ExperienceSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const timeline = sectionRef.current?.querySelector<HTMLElement>(".gradient-line");
      const timelineTrack = sectionRef.current?.querySelector<HTMLElement>(".experience-timeline");

      if (timeline && timelineTrack) {
        gsap.fromTo(
          timeline,
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineTrack,
              start: "top center",
              end: "bottom center",
              scrub: true,
            },
          },
        );
      }

      gsap.utils
        .toArray<HTMLElement>(".exp-card-wrapper")
        .forEach((wrapper) => {
          const card = wrapper.querySelector<HTMLElement>(".timeline-card");
          const text = wrapper.querySelector<HTMLElement>(".expText");

          if (card) {
            gsap.from(card, {
              xPercent: -20,
              opacity: 0,
              duration: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
              },
            });
          }

          if (text) {
            gsap.from(text, {
              xPercent: 20,
              opacity: 0,
              duration: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: text,
                start: "top 80%",
              },
            });
          }
        });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="w-full md:mt-40 mt-20 section-padding xl:px-0"
    >
      <div className="w-full h-full md:px-20 px-5">
        <TitleHeader
          title="Professional & Academic Journey"
          sub="My Career Overview"
        />

        <div className="experience-timeline mt-32 relative">
          <div className="timeline-wrapper">
            <div className="gradient-line w-1 h-full" />
          </div>
          <div className="relative z-50 xl:space-y-32 space-y-10">
            {expCards.map((card) => (
              <div key={card.title} className="exp-card-wrapper">
                <div className="xl:w-2/6">
                  <GlowCard card={card} />
                </div>

                <div className="xl:w-4/6">
                  <div className="flex items-start">
                    <div className="expText flex xl:gap-20 md:gap-10 gap-5 relative z-20">
                      <div className="timeline-logo">
                        <img src={card.iconPath} alt="" />
                      </div>
                      <div>
                        <h2 className="font-semibold text-3xl">{card.title}</h2>
                        <p className="my-5 text-white-50">{card.date}</p>
                        <p className="text-blue-50 italic">{card.focusLabel}</p>
                        <ul className="list-disc ms-5 mt-5 flex flex-col gap-5 text-white-50">
                          {card.responsibilities.map((responsibility) => (
                            <li key={responsibility} className="text-lg">
                              {responsibility}
                            </li>
                          ))}
                        </ul>
                        <p className="text-white-50 mt-5">{card.technologies}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
