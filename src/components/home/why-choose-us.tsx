import { ShieldCheck, Wrench, Truck, BadgePercent, Users, HeadphonesIcon } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { getProjects } from "@/lib/data/projects";
import { getProducts } from "@/lib/data/products";
import { getCategories } from "@/lib/data/categories";

const reasons = [
  { icon: ShieldCheck, title: "Quality-Assured Products", description: "Sourced from trusted local and international brands, backed by manufacturer warranties." },
  { icon: Wrench, title: "Expert Installation", description: "Trained, insured installation crews for every product category we supply." },
  { icon: Truck, title: "Nationwide Delivery", description: "Reliable logistics to Nairobi and major towns across Kenya." },
  { icon: BadgePercent, title: "Competitive Pricing", description: "Fair retail pricing and bulk rates for contractors and developers." },
  { icon: Users, title: "Trusted by Professionals", description: "Relied on by architects, interior designers and property developers." },
  { icon: HeadphonesIcon, title: "Responsive Support", description: "Fast WhatsApp and phone support from quotation through aftercare." },
];

export async function WhyChooseUs() {
  const [projects, products, categories] = await Promise.all([
    getProjects(),
    getProducts(),
    getCategories(),
  ]);

  const stats = [
    { value: 10, suffix: "+", label: "Years in Business" },
    { value: projects.length, suffix: "+", label: "Projects Completed" },
    { value: products.length, suffix: "+", label: "Products Stocked" },
    { value: categories.length, suffix: "+", label: "Product Categories" },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Why Maven Enterprise"
        title="Why Choose Maven Enterprise Ltd"
        description="We combine quality products, professional installation and dependable service to make your interior project stress-free from start to finish."
      />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 transition-shadow hover:shadow-lg hover:shadow-foreground/5"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
              <Icon className="size-4" />
            </span>
            <div>
              <h3 className="font-heading text-sm font-semibold text-foreground">{title}</h3>
              <p className="mt-1 text-sm leading-snug text-muted-foreground">{description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 rounded-3xl bg-secondary/70 p-6 sm:grid-cols-4">
        {stats.map((stat) => (
          <AnimatedCounter key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}
