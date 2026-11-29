import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import TitleHeader from "../components/TitleHeader";
import { gsap } from "gsap";
import TechIcon, { type SceneKind } from "../components/Models/TechLogos/TechIcon";
const scenes: { name: string; kind: SceneKind }[] = [
  { name: "React", kind: "react" },
  { name: "TypeScript", kind: "typescript" },
  { name: "Java + Spring Boot", kind: "java" },
  { name: "Three.js", kind: "three" },
  { name: "Git", kind: "git" },
];

const TechStack = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update(); media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting));
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      ".tech-card",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
        stagger: 0.2,
        scrollTrigger: {
          trigger: "#skills",
          start: "top center",
        },
      },
    );
  }, []);

  return (
    <section id="skills" className="flex flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="My Preferred Tech Stack"
          sub="Technologies I Build With"
        />
        <div ref={gridRef} className="tech-grid">
          {scenes.map((scene) => (
            <div
              key={scene.name}
              className="card-border tech-card overflow-hidden group xl:rounded-full rounded-lg"
            >
              <div className="tech-card-content">
                <div className="tech-icon-wrapper">
                  <TechIcon kind={scene.kind} active={isVisible && pageVisible} reducedMotion={reducedMotion} />
                </div>
                <div className="padding-x w-full">
                  <p>{scene.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
