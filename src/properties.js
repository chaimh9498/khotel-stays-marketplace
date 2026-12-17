import generatedProperties from './properties.generated.json';

export const siteBase = () => {
  if (typeof window === 'undefined') return '/';
  return window.location.pathname.startsWith('/khotel-stays-marketplace/')
    ? '/khotel-stays-marketplace/'
    : '/';
};

export const mediaUrl = (value = '') => `${siteBase()}${value.replace(/^\/+/, '')}`;
export const propertyUrl = (property) => `${siteBase()}properties/${property.pageSlug}/`;
export const destinationUrl = (city) => `${siteBase()}stays/${city.toLowerCase()}/`;

export const properties = generatedProperties.map((property) => ({
  ...property,
  image: property.images[0]
}));

export const nightlyRateRange = ({ city, beds, guests, style, features }) => {
  const sameCity = properties.filter((property) => property.city === city);
  const closeMatches = sameCity.filter((property) => Math.abs(property.beds - beds) <= 1 && Math.abs(property.guests - guests) <= 5);
  const comparables = closeMatches.length >= 2 ? closeMatches : sameCity.length ? sameCity : properties;
  const sorted = comparables.map((property) => property.price).sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  const styleFactor = { Comfortable: .88, Premium: 1, Exceptional: 1.16 }[style] || 1;
  const featureFactors = { View: .06, 'Balcony or garden': .05, 'Pool or jacuzzi': .12, 'Kosher / Shabbat ready': .03, 'Parking or elevator': .03 };
  const featureFactor = features.reduce((total, feature) => total + (featureFactors[feature] || 0), 0);
  const guestFactor = Math.max(.86, Math.min(1.18, 1 + (guests - 6) * .018));
  const adjusted = median * styleFactor * guestFactor * (1 + featureFactor);
  return {
    low: Math.round(adjusted * .84 / 10) * 10,
    high: Math.round(adjusted * 1.16 / 10) * 10,
    comparables: comparables.length
  };
};
