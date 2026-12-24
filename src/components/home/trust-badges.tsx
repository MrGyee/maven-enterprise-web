import { ShieldCheck, Wrench, Truck, Users } from "lucide-react";

// Short, condensed versions of the same claims made (at greater length) in
// why-choose-us.tsx further down the page — surfaced here too since they
// never otherwise appear until a visitor scrolls past the hero.
const badges = [
  { icon: ShieldCheck, label: "Quality-Assured Products" },
  { icon: Wrench, label: "Expert Installation" },
  { icon: Truck, label: "Nationwide Delivery" },
  { icon: Users, label: "Trusted by Professionals" },
];

export function TrustBadges() {
  return (
    <div className="border-b border-border bg-secondary/40">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-4 sm:px-6 lg:px-8">
        {badges.map(({ icon: Icon, label }) => (
          <span key={label} className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Icon className="size-4 text-primary" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
