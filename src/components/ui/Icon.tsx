import {
  Server, Cloud, Fingerprint, Network, ShieldCheck, Sparkles, Workflow, Building2, Lock, HeartPulse, Rocket,
  type LucideProps,
} from "lucide-react";

const map = {
  server: Server, cloud: Cloud, fingerprint: Fingerprint, network: Network, shield: ShieldCheck, sparkles: Sparkles,
  workflow: Workflow, building: Building2, lock: Lock, heart: HeartPulse, rocket: Rocket,
};
export type IconName = keyof typeof map;
export function Icon({ name, ...p }: { name: IconName } & LucideProps) {
  const C = map[name];
  return <C aria-hidden {...p} />;
}
