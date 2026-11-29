import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import TitleHeader from "../components/TitleHeader";

gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const project1Ref = useRef<HTMLElement>(null);
  const project2Ref = useRef<HTMLAnchorElement>(null);
  const project3Ref = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const cards = [project1Ref.current, project2Ref.current, project3Ref.current].filter(
        (card) => card !== null,
      );
      gsap.fromTo(
        cards,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section id="work" ref={sectionRef} className="app-showcase scroll-mt-28">
      <div className="w-full">
        <TitleHeader title="Projects I've Built & Am Building" sub="Selected Work" />

        <div className="showcaselayout">
          <article ref={project1Ref} className="first-project-wrapper project-card card-border rounded-xl overflow-hidden">
            <div className="image-wrapper">
              <img src="/images/erp-system.webp" alt="Bissinger OS project artwork" width="1254" height="1254" loading="lazy" decoding="async" />
            </div>
            <div className="text-content">
              <h2>Enterprise Resource Planning Platform</h2>
              <p className="text-white-50 md:text-xl">
                Building a private ERP platform for Bissinger Lights to bring business data and workflows into one place. The software and its interface remain confidential.
              </p>
            </div>
          </article>

          <div className="project-list-wrapper">
            <a
              ref={project2Ref}
              className="project project-card card-border rounded-xl overflow-hidden"
              href="https://github.com/lorenzo689/World-Atlas"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="image-wrapper">
                <img src="/images/interactive-history.jpg" alt="Earth viewed from space" width="2048" height="2048" loading="lazy" decoding="async" />
              </div>
              <div className="project-copy">
                <h2>Interactive Historical Explorer</h2>
                <p className="text-white-50">
                  An interactive 3D atlas that brings historical borders, country data, and geography together on a globe.
                </p>
              </div>
            </a>

            <a
              ref={project3Ref}
              className="project project-card card-border rounded-xl overflow-hidden"
              href="https://github.com/lorenzo689"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="image-wrapper">
                <img src="/images/engineering-lab.jpg" alt="Code on a developer's screen" width="3000" height="1952" loading="lazy" decoding="async" />
              </div>
              <div className="project-copy">
                <h2>Engineering Lab</h2>
                <p className="text-white-50">
                  Smaller projects and technical experiments where I explore backend development, systems, and computer science fundamentals.
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
