import { useRef, type MouseEvent } from "react";
import { expCards } from "../constants";

type GlowCardProps = {
  card: (typeof expCards)[number];
};

const GlowCard = ({ card }: GlowCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    // Get the mouse position relative to card
    const rect = card.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;

    // calc the angle from the center of the card
    let angle = Math.atan2(mouseY, mouseX) * (180 / Math.PI);

    angle = (angle + 360) % 360;

    card.style.setProperty("--start", String(angle + 60));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="card card-border timeline-card rounded-xl p-10"
    >
      <div className="glow" />
      <div className="flex items-center gap-1 mb-5">
        <img src={card.iconPath} alt="" className="size-5" />
      </div>
      <div className="mb-5">
        <p className="text-white-50 text-lg">{card.category}</p>
        <h3 className="font-semibold text-xl mt-3">{card.organization}</h3>
        <p className="text-white-50 text-lg mt-3">{card.summary}</p>
        <p className="text-white-50 mt-3">{card.location}</p>
      </div>
    </div>
  );
};

export default GlowCard;
