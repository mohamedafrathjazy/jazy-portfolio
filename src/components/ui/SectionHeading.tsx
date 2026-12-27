import { Reveal, SplitText } from "./Reveal";

/** Editorial section heading: roman numeral, gilded rule, serif title. */
const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export function SectionHeading({ eyebrow, title, lede, center }: { eyebrow: string; title: string; lede?: string; center?: boolean }) {
  const m = eyebrow.match(/^(\d+)\s*—\s*(.+)$/);
  const num = m ? roman[parseInt(m[1], 10) - 1] : null;
  const label = m ? m[2] : eyebrow;
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Reveal>
        <p className={`flex items-center gap-4 ${center ? "justify-center" : ""}`}>
          {num && <span className="numeral text-2xl leading-none">{num}.</span>}
          <span className="h-px w-10 bg-accent/60" />
          <span className="eyebrow">{label}</span>
        </p>
      </Reveal>
      <h2 className="h-section mt-6"><SplitText text={title} /></h2>
      {lede && <Reveal delay={0.15}><p className={`lede mt-6 ${center ? "mx-auto" : ""}`}>{lede}</p></Reveal>}
    </div>
  );
}
