import { IMAGES, MENU_SECTIONS } from '../data/soleData';
import { SafeImage } from '../components/SafeImage';

export function CafeMenuPage() {
  return (
    <div className="flex flex-col flex-1">
      {/* Menu Header */}
      <section className="py-section bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-on-surface-variant uppercase tracking-widest">
              214 Rue Saint-Honoré · Daily 7:30 AM – 6:00 PM
            </span>
            <h1 className="font-display text-display-md text-on-surface text-balance">
              The SŌLÉ Café Menu
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Every espresso is dialed in each morning using our freshly roasted beans, paired with
              house-made botanical syrups and warm viennoiserie.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-surface-container border border-outline-variant">
              <SafeImage
                src={IMAGES.menuBakeryCroissant}
                alt="Freshly baked butter croissant and espresso at SŌLÉ café"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Categories Grid */}
      <section className="py-section bg-surface-container-low flex-1">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          {MENU_SECTIONS.map((section) => (
            <div
              key={section.id}
              className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-xl flex flex-col gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-md">
                <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-widest">
                  {section.eyebrow}
                </span>
                <h2 className="font-headline text-headline-md text-on-surface">{section.title}</h2>
              </div>

              <div className="flex flex-col gap-gutter-md">
                {section.items.map((item) => (
                  <div key={item.name} className="flex items-start justify-between gap-gutter-md">
                    <div className="flex flex-col">
                      <h3 className="font-headline text-title-md text-on-surface">{item.name}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {item.description}
                      </p>
                    </div>
                    <span className="font-body text-title-md text-on-surface tabular-nums shrink-0">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
