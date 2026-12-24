import { getBrands } from "@/lib/data/brands";
import { SectionHeading } from "@/components/shared/section-heading";

export async function BrandsStrip() {
  const brands = await getBrands();
  // Rendered twice so the track's own width is exactly double one full
  // cycle — translateX(-50%) in the marquee keyframes then loops seamlessly
  // instead of jumping.
  const track = [...brands, ...brands];

  return (
    <section className="overflow-hidden py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our Partners" title="Brands We Stock" align="center" />
      </div>
      <div className="group relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee gap-x-14 group-hover:[animation-play-state:paused]">
          {track.map((brand, index) => (
            <span
              key={`${brand.slug}-${index}`}
              className="shrink-0 font-heading text-lg font-semibold tracking-wide text-muted-foreground/70 grayscale transition-all hover:text-primary hover:grayscale-0"
            >
              {brand.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
