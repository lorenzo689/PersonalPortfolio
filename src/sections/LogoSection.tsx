import { technologyMarqueeItems } from "../constants";
import TitleHeader from "../components/TitleHeader";

const LogoSection = () => (
  <section className="md:my-20 my-10">
    <style>{`
      @keyframes technology-marquee {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }
      @media (prefers-reduced-motion: reduce) {
        .marquee-box { animation: none !important; }
      }
    `}</style>
    <div className="padding-x">
      <TitleHeader title="Technologies Used in My Projects" sub="Project Toolkit" />
    </div>

    <div className="relative mt-10 md:mt-14">
      <div className="gradient-edge" />
      <div className="gradient-edge" />
      <div className="marquee h-52">
        <div
          className="marquee-box"
          style={{
            width: "max-content",
            overflow: "visible",
            animation: "technology-marquee 60s linear infinite",
            willChange: "transform",
          }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex flex-none items-center"
              style={{
                gap: "clamp(2.5rem, 4vw, 4.75rem)",
                paddingRight: "clamp(2.5rem, 4vw, 4.75rem)",
              }}
            >
              {technologyMarqueeItems.map((name) => (
                <span
                  key={name}
                  className="marquee-item flex-none whitespace-nowrap text-blue-50"
                  style={{
                    width: "auto",
                    fontSize: "clamp(2.5rem, 3.3vw, 4rem)",
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: "-0.035em",
                  }}
                >
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default LogoSection;
