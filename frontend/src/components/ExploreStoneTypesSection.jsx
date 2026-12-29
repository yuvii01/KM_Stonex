import React from 'react';
import ShowcaseSection from './ShowcaseSection';

const FEATURED_STONE_TYPES = [
  {
    id: 'italian-marble',
    name: 'Italian Marble',
    description: 'Timeless imported marble collections for refined interiors and premium spaces.',
    image: '/collections/italian-marble-type.jpg',
    path: '/category/marble?type=imported',
  },
  {
    id: 'granites',
    name: 'Granites',
    description: 'Durable architectural granites in rich textures for kitchens, flooring, and facades.',
    image: '/granite_images/Fusion Gold Granite.webp',
    path: '/category/granite',
  },
  {
    id: 'semi-precious-stones',
    name: 'Semi-Precious Stones',
    description: 'Rare agate, quartz, malachite, and mother-of-pearl gemstone slabs for luxury interiors.',
    image: '/gemstones/agate/indianblueagate.jpg',
    path: '/explore-luxury',
  },
  {
    id: 'quartzite-stone',
    name: 'Quartzite Stone',
    description: 'Premium quartzite surfaces known for striking character and design impact.',
    image: '/marble/green.png',
    path: '/explore-luxury/stone/quartzite',
  },
  {
    id: 'exotic-marble',
    name: 'Exotic Marble',
    description: 'Distinctive marble selections for statement walls, floors, and focal spaces.',
    image: '/collections/exotic-marble.jpg',
    path: '/explore-luxury/stone/exotic-marble',
  },
  {
    id: 'travertine-limestone',
    name: 'Travertine & Limestone',
    description: 'Soft, earthy natural stone options for calm, textured, architectural interiors.',
    image: '/collections/travertine-stone.jpg',
    path: '/category/other-natural-stones?type=travertine-limestone',
  },
];

export default function ExploreStoneTypesSection() {
  return (
    <ShowcaseSection
      id="featured-collections"
      eyebrow="FEATURED COLLECTIONS"
      title="Explore by Stone Type"
      subtitle="Browse imported marble, granites, semi-precious stones, quartzite, and other premium natural stone collections for homes, villas, and design-led spaces."
      items={FEATURED_STONE_TYPES}
    />
  );
}
