import { Reveal } from "./Reveal";
import { DecryptText } from "./DecryptText";
import { Lock } from "lucide-react";

export function SectionHeading({ eyebrow, title, lede, center }: { eyebrow: string; title: string; lede?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Reveal><p className="eyebrow inline-flex items-center gap-2"><Lock size={11} aria-hidden /> {eyebrow}</p></Reveal>
      <h2 className="h-section mt-3"><DecryptText text={title} /></h2>
      {lede && <Reveal delay={0.15}><p className={`lede ${center ? "mx-auto" : ""}`}>{lede}</p></Reveal>}
    </div>
  );
}
