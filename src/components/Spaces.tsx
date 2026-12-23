import { media } from '../lib/media';

const spaces = [
  { image: 'villa-kitchen.webp', title: '01 · VILLA KITCHEN', location: 'EMIRATES HILLS, DUBAI', alt: 'AQUAM in a warm stone villa kitchen in Emirates Hills' },
  { image: 'executive-office.webp', title: '02 · EXECUTIVE SUITE', location: 'DIFC, DUBAI', alt: 'AQUAM in an executive office overlooking Dubai' },
  { image: 'penthouse-lounge.webp', title: '03 · PRIVATE RESIDENCE', location: 'PALM JUMEIRAH, DUBAI', alt: 'AQUAM in a sunlit private residence on Palm Jumeirah' },
];

export function Spaces() {
  return <section className="spaces" id="spaces" aria-labelledby="spaces-title">
    <div className="spaces-heading section-shell">
      <p className="eyebrow">IN RESIDENCE &amp; SPACE</p>
      <h2 id="spaces-title">Built for architecture.</h2>
    </div>
    <div className="spaces-gallery">
      {spaces.map((space, index) => <figure className={`space-plate${index === 0 ? ' space-featured' : ''}`} key={space.image}>
        <div className="space-image"><img src={media(`spaces/${space.image}`)} alt={space.alt} width={1920} height={1080} loading="lazy" decoding="async" /></div>
        <figcaption className="technical"><span>{space.title}</span><span>{space.location}</span></figcaption>
      </figure>)}
    </div>
  </section>;
}
