import { media } from "../lib/media";
const spaces = [
  { image: "villa-kitchen.webp", title: "Dubai Villa", alt: "AQUAM concept placement in a warm stone Dubai villa kitchen" },
  { image: "executive-office.webp", title: "DIFC Lounge", alt: "AQUAM concept placement in an executive office overlooking Dubai" },
  { image: "penthouse-lounge.webp", title: "Palm Residence", alt: "AQUAM concept placement in a sunlit Palm Jumeirah residence" },
];
export function Spaces() {
  return (
    <section className="spaces" id="spaces" aria-labelledby="spaces-title">
      <div className="sr-only">
        <p className="eyebrow">02 / SPACES</p>
        <h2 id="spaces-title">Water within the architecture.</h2>
      </div>
      <div className="spaces-gallery">
        {spaces.map((space) => (
          <figure className="space-plate" key={space.image}>
            <img src={media(`spaces/${space.image}`)} alt={space.alt} width={1920} height={1080} loading="lazy" decoding="async" />
            <figcaption><span>{space.title}</span><small>Illustrative UAE placement</small></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
