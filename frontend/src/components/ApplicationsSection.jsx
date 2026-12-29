import React from 'react';
import { KM_APPLICATIONS } from '../utils/applications';
import ShowcaseSection from './ShowcaseSection';

export default function ApplicationsSection() {
  return (
    <ShowcaseSection
      id="application"
      eyebrow="APPLICATIONS"
      title="Find the Right Stone for Every Space"
      subtitle="Explore how imported marble, onyx, quartzite, granite, and semi-precious natural stones work across flooring, feature walls, staircases, bathrooms, kitchens, and luxury interiors."
      items={KM_APPLICATIONS}
      getPath={(app) => `/applications/${app.slug}`}
    />
  );
}
