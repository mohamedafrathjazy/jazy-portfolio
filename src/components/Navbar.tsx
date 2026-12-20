"use client";
import { Linkedin } from "@/components/ui/LinkedinIcon";
import Link from "next/link";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div className="absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-accent via-cyan to-platinum" style={{ scaleX: progress }} aria-hidden />
      <div className={`transition-all duration-500 ${scrolled ? "glass border-x-0 border-t-0 py-2.5" : "py-4"}`}>
        <nav className="container flex items-center justify-between gap-4" aria-label="Primary">
          <Link href="/" className="focus-ring flex items-center gap-3 rounded-lg" aria-label="Home">
            <span className="h-2 w-2 rounded-full bg-gradient-to-br from-accent to-cyan shadow-[0_0_12px_rgb(var(--cyan)/0.8)]" aria-hidden />
            <span className="font-display text-[15px] font-semibold tracking-wide text-ink">{profile.name}</span>
          </Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="focus-ring rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:text-ink">{n.label}</Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="focus-ring glass hidden h-10 w-10 place-items-center rounded-full text-muted hover:text-ink sm:grid">
              <Linkedin size={16} />
            </a>
            <ThemeToggle />
            <button className="focus-ring glass grid h-10 w-10 place-items-center rounded-full lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 bg-bg/95 backdrop-blur-xl lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="container flex items-center justify-between py-4">
              <span className="font-display text-[15px] font-semibold text-ink">{profile.name}</span>
              <button className="focus-ring glass grid h-10 w-10 place-items-center rounded-full" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18} /></button>
            </div>
            <ul className="container mt-8 space-y-1">
              {nav.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <Link href={n.href} onClick={() => setOpen(false)} className="block border-b hairline py-4 font-display text-2xl text-ink">{n.label}</Link>
                </motion.li>
              ))}
              <li className="pt-6">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-cyan"><Linkedin size={18} /> LinkedIn</a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
