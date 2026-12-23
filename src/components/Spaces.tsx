import { media } from "../lib/media";

const spaces = [
  {
    image: "villa-kitchen.webp",
    title: "VILLA KITCHEN",
    location: "EMIRATES HILLS, DUBAI",
    alt: "AQUAM in a warm stone villa kitchen in Emirates Hills",
  },
  {
    image: "executive-office.webp",
    title: "EXECUTIVE SUITE",
    location: "DIFC, DUBAI",
    alt: "AQUAM in an executive office overlooking Dubai",
  },
  {
    image: "penthouse-lounge.webp",
    title: "PRIVATE RESIDENCE",
    location: "PALM JUMEIRAH, DUBAI",
    alt: "AQUAM in a sunlit private residence on Palm Jumeirah",
  },
];

export function Spaces() {
  return (
    <section className="spaces" id="spaces" aria-labelledby="spaces-title">
      <div className="spaces-heading section-shell">
        <p className="eyebrow">03 / SPACES</p>
        <h2 id="spaces-title">Water within the architecture.</h2>
        <p className="small-note">
          UAE concept interiors · illustrative placements, not documented
          installations.
        </p>
      </div>
      <div className="spaces-gallery">
        {spaces.map((space, index) => (
          <figure
            className={`space-plate${index === 0 ? " space-featured" : ""}`}
            key={space.image}
          >
            <div className="space-image">
              <img
                src={media(`spaces/${space.image}`)}
                alt={space.alt}
                width={1920}
                height={1080}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="technical">
              <span>{space.title}</span>
              <span>{space.location}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
