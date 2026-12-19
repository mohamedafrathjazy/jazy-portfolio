import Link from "next/link";
import { Linkedin } from "@/components/ui/LinkedinIcon";

import { nav, profile } from "@/data/site";
import { Monogram } from "./Monogram";

export function Footer() {
  return (
    <footer className="border-t hairline py-10">
      <div className="container flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          <Monogram size={30} />
          <div>
            <p className="text-sm font-semibold text-ink">{profile.name}</p>
            <p className="text-xs text-muted">{profile.title} · {profile.location}</p>
          </div>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted">
          {nav.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-ink">{n.label}</Link></li>)}
        </ul>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"><Linkedin size={15} /> /in/{profile.linkedinHandle}</a>
      </div>
      <p className="container mt-8 text-center text-xs text-muted/80 md:text-left">
        © {new Date().getFullYear()} {profile.name}. Architecture diagrams are illustrative. Product names and logos are trademarks of their respective owners.
      </p>
    </footer>
  );
}
