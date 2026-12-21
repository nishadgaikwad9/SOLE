import { IMAGES, STORY_PILLARS } from '../data/soleData';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  return (
    <div className="flex flex-col flex-1">
      {/* Story Hero */}
      <section className="py-section lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-on-surface-variant uppercase tracking-widest">
              Our Love for Coffee
            </span>
            <h1 className="font-display text-display-md text-on-surface text-balance">
              A little moment, a little magic.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              At SŌLÉ, we believe coffee is more than just a drink. It’s a little pause in a busy
              day, a conversation with someone special and a moment worth enjoying. Every cup brings
              a little warmth and magic.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-surface-container border border-outline-variant">
              <SafeImage
                src={IMAGES.storyCafeInterior}
                alt="Sunlit SŌLÉ café interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy, Sourcing, Craft */}
      <section className="py-section lg:py-section-lg bg-surface-container-low flex-1">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
          {STORY_PILLARS.map((pillar) => (
            <article
              key={pillar.eyebrow}
              className="h-full bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-xl flex flex-col gap-gutter-md"
            >
              <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-widest">
                {pillar.eyebrow}
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">{pillar.title}</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
