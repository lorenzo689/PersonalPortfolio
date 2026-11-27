import { useEffect, useRef, useState } from "react";
import { counterItems } from "../constants";

const AnimatedValue = ({ value, suffix }: { value: number; suffix: string }) => {
  const elementRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        observer.disconnect();
        const start = performance.now();
        const duration = 2500;

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(value * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={elementRef}>{displayValue}{suffix}</span>;
};

const AnimatedCounter = () => (
  <div id="counter" className="padding-x-lg xl:mt-0 mt-32">
    <div className="mx-auto grid-4-cols">
      {counterItems.map((item) => (
        <div
          key={item.label}
          className="bg-zinc-900 rounded-lg p-10 flex flex-col justify-center"
        >
          <div className="counter-number text-white text-5xl font-bold mb-2">
            <AnimatedValue value={item.value} suffix={item.suffix} />
          </div>
          <div className="text-white-50 text-lg">{item.label}</div>
        </div>
      ))}
    </div>
  </div>
);

export default AnimatedCounter;
