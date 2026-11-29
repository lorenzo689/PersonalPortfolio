import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TitleHeader from "../components/TitleHeader";
import activity from "../data/githubActivity.json";
import "./EngineeringActivity.css";

gsap.registerPlugin(ScrollTrigger);

const githubUrl = "https://github.com/lorenzo689";
const interests = [
  { title: "Backend Engineering", description: "Designing reliable APIs, data flows and business logic." },
  { title: "Distributed Systems", description: "Understanding messaging, coordination and failure between services." },
  { title: "Software Security", description: "Studying authentication, threat models and safer defaults." },
  { title: "Computer Networking", description: "Looking deeper into protocols and how systems communicate." },
];

type Day = { date: string; count: number; level: number };
const days: Day[] = activity.available ? activity.days : [];
const firstDayOffset = days.length
  ? new Date(`${days[0].date}T12:00:00Z`).getUTCDay()
  : 0;
const paddedDays: (Day | null)[] = [
  ...Array<null>(firstDayOffset).fill(null),
  ...days,
];
while (paddedDays.length % 7 !== 0) paddedDays.push(null);
const weeks = Array.from({ length: paddedDays.length / 7 }, (_, index) =>
  paddedDays.slice(index * 7, index * 7 + 7),
);
const months = days.reduce<{ label: string; week: number }[]>((result, day, index) => {
  const month = day.date.slice(0, 7);
  if (index === 0 || month !== days[index - 1].date.slice(0, 7)) {
    result.push({
      label: new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" }).format(
        new Date(`${day.date}T12:00:00Z`),
      ),
      week: Math.floor((firstDayOffset + index) / 7),
    });
  }
  return result;
}, []).filter((month, index, all) => index > 0 || all.length === 1 || all[1].week - month.week > 2);
const dateLabel = (date: string) =>
  new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));

const EngineeringActivity = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const dayRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeDay, setActiveDay] = useState(days.length - 1);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        ".activity-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        },
      );
    },
    { scope: sectionRef },
  );

  const moveDay = (current: number, key: string) => {
    const step = { ArrowRight: 7, ArrowLeft: -7, ArrowDown: 1, ArrowUp: -1 }[key];
    if (step === undefined) return;
    const next = Math.max(0, Math.min(days.length - 1, current + step));
    setActiveDay(next);
    dayRefs.current[next]?.focus();
  };

  return (
    <section id="activity" ref={sectionRef} className="section-padding activity-section">
      <div className="w-full h-full md:px-10 px-5">
        <div className="activity-reveal">
          <TitleHeader title="Always Building Something." sub="Beyond the Portfolio" />
          <p className="activity-intro text-blue-50 text-center mx-auto">
            A record of my development activity and the engineering questions I explore beyond the projects above.
          </p>
        </div>

        <div className="activity-reveal card-border rounded-xl activity-panel">
          <div className="activity-panel-top">
            <div>
              <h3 className="text-white text-2xl font-semibold">Development activity</h3>
              {activity.available ? (
                <p className="text-blue-50 mt-2">
                  <span className="text-white-50 font-semibold">{activity.total.toLocaleString("en-US")}</span>{" "}
                  contributions · {dateLabel(activity.from)} – {dateLabel(activity.to)}
                </p>
              ) : (
                <p className="text-blue-50 mt-2">
                  GitHub activity is temporarily unavailable.
                </p>
              )}
            </div>
          </div>

          {activity.available && (
            <div className="activity-chart" role="region" aria-label="GitHub contributions over the last 12 months" tabIndex={0}>
              <div className="activity-months" aria-hidden="true" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
                {months.map(({ label, week }, index) => (
                  <span key={`${label}-${index}`} style={{ gridColumn: week + 1 }}>{label}</span>
                ))}
              </div>
              <div className="activity-weeks" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
                {weeks.map((week, weekIndex) => (
                  <div className="activity-week" key={weekIndex}>
                    {week.map((day, dayIndex) => {
                      if (!day) return <span className="activity-day-placeholder" key={`empty-${dayIndex}`} />;
                      const index = weekIndex * 7 + dayIndex - firstDayOffset;
                      const label = `${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${dateLabel(day.date)}`;
                      return (
                        <button
                          key={day.date}
                          ref={(node) => { dayRefs.current[index] = node; }}
                          type="button"
                          className={`activity-day activity-level-${day.level}`}
                          tabIndex={index === activeDay ? 0 : -1}
                          aria-label={label}
                          data-tooltip={label}
                          onFocus={() => setActiveDay(index)}
                          onKeyDown={(event) => {
                            if (event.key.startsWith("Arrow")) {
                              event.preventDefault();
                              moveDay(index, event.key);
                            }
                          }}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
              <p className="activity-chart-note text-blue-50">Each square represents one day. Scroll or use arrow keys to explore.</p>
            </div>
          )}
        </div>

        <div className="activity-reveal activity-group">
          <h3 className="text-white text-3xl font-semibold">Currently Exploring</h3>
          <ul className="activity-interests mt-8">
            {interests.map(({ title, description }) => (
              <li key={title}>
                <h4 className="text-white text-xl font-semibold">{title}</h4>
                <p className="text-white-50 mt-2">{description}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="activity-reveal activity-closing">
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="activity-profile-link">
            Explore my GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default EngineeringActivity;
