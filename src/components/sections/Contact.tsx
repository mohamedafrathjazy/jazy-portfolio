import { Download, MapPin } from "lucide-react";
import { Linkedin } from "@/components/ui/LinkedinIcon";
import { profile } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { SplitText, Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-36">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(var(--accent)/0.16),transparent_60%)]" />
      <div aria-hidden className="hex-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="container text-center">
        <Reveal><p className="flex items-center justify-center gap-4"><span className="numeral text-2xl">IX.</span><span className="h-px w-10 bg-accent/60" /><span className="eyebrow">Connect</span></p></Reveal>
        <h2 className="mx-auto mt-8 max-w-4xl font-display text-[clamp(2.2rem,5.5vw,4.4rem)] font-medium italic leading-[1.1] text-ink">
          <SplitText text={profile.manifesto} />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-muted">Open to conversations with technology leaders, hiring teams and peers about enterprise infrastructure, identity and security.</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button href={profile.linkedin} external ariaLabel="Connect on LinkedIn (opens in a new tab)"><Linkedin size={16} /> Connect on LinkedIn</Button>
            {profile.cvPath && <Button href={profile.cvPath} variant="ghost" download ariaLabel="Download CV (PDF)"><Download size={16} /> Download CV</Button>}
          </div>
          <p className="mt-8 inline-flex items-center gap-1.5 text-sm text-muted"><MapPin size={14} /> {profile.location}</p>
        </Reveal>
      </div>
    </section>
  );
}
