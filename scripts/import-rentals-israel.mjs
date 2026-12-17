import { execFile } from 'node:child_process';
import { access, mkdir, rm, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import path from 'node:path';

const run = promisify(execFile);
const root = path.resolve(import.meta.dirname, '..');
const sourceSite = 'https://rentals-israel.com';
const targetSite = 'https://khotelstays.com';

const bedroomOverrides = {
  1133: 1, 1132: 5, 1130: 5, 1125: 4, 1124: 1, 1123: 6, 1122: 4,
  1121: 3, 1119: 2, 1118: 5, 1117: 5, 1116: 5, 1115: 1, 1114: 5,
  1113: 2, 1112: 1, 1110: 3.5, 1109: 3.5, 1108: 1, 1106: 1, 1105: 1,
  1103: 1, 1102: 3, 1101: 9, 1100: 1, 1099: 2, 1098: 4, 1097: 3
};

const htmlEntities = new Map([
  ['&nbsp;', ' '], ['&#160;', ' '], ['&amp;', '&'], ['&quot;', '"'], ['&#39;', "'"],
  ['&lt;', '<'], ['&gt;', '>']
]);

const cleanText = (value = '') => value
  .replace(/<br\s*\/?\s*>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&(?:nbsp|amp|quot|lt|gt);|&#(?:160|39);/g, (entity) => htmlEntities.get(entity) || entity)
  .replace(/\s+/g, ' ')
  .trim();

const escapeHtml = (value = '') => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
})[character]);

const shortDescription = (description, limit = 158) => description.length <= limit
  ? description
  : `${description.slice(0, limit - 1).replace(/\s+\S*$/, '')}…`;

const brandedTitle = (value) => {
  const suffix = ' | Khotel Stays';
  if (`${value}${suffix}`.length <= 60) return `${value}${suffix}`;
  const shortened = value.slice(0, 60 - suffix.length - 1).replace(/\s+\S*$/, '');
  return `${shortened}…${suffix}`;
};

const extractLd = (html) => [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
  .map((match) => {
    try { return JSON.parse(match[1]); } catch { return null; }
  })
  .filter(Boolean);

const inferCity = (property) => {
  const text = `${property.name} ${property.address?.addressLocality || ''} ${property.address?.streetAddress || ''}`;
  if (/tiberias/i.test(text)) return 'Tiberias';
  if (/tzfat|safed|citadel|hapalmach|ha-meginim/i.test(text)) return 'Safed';
  return 'Jerusalem';
};

const inferType = (property, description) => {
  const text = `${property.name} ${description}`;
  if (/estate/i.test(property.name) && /pool|sauna|nine bedroom/i.test(description)) return 'Estate';
  if (/villa/i.test(text)) return 'Villa';
  if (/penthouse/i.test(text)) return 'Penthouse';
  if (/suite/i.test(property.name)) return 'Suite';
  return 'Apartment';
};

const inferAmenities = (description) => {
  const rules = [
    [/private pool|swimming pool|heated indoor pool|endless pool/i, 'Private pool'],
    [/jacuzzi|jetted tub|spa bath/i, 'Jacuzzi'],
    [/balcony/i, 'Balcony'],
    [/garden|backyard|courtyard/i, 'Garden or courtyard'],
    [/rooftop|roof terrace/i, 'Rooftop'],
    [/kosher kitchen|kosher mikvah/i, 'Kosher amenities'],
    [/shabbat/i, 'Shabbat ready'],
    [/panoramic|mountain view|galilee view|jerusalem view|sea of galilee|kinneret view/i, 'Scenic view'],
    [/private parking|free parking|parking area/i, 'Parking'],
    [/elevator|lift/i, 'Elevator'],
    [/high-speed wi-?fi|free wi-?fi|wireless internet/i, 'Wi-Fi'],
    [/air conditioning|air-conditioned/i, 'Air conditioning'],
    [/sauna/i, 'Sauna'],
    [/outdoor kitchen/i, 'Outdoor kitchen']
  ];
  return rules.filter(([pattern]) => pattern.test(description)).map(([, label]) => label);
};

const fetchText = async (url) => {
  const response = await fetch(url, { headers: { 'user-agent': 'KhotelStaysImporter/1.0' } });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`);
  return response.text();
};

const normalize = (property, sourceUrl) => {
  const id = Number(sourceUrl.split('/').filter(Boolean).pop());
  const slug = sourceUrl.split('/').filter(Boolean).at(-2);
  const description = cleanText(property.description);
  const city = inferCity(property);
  const pageSlug = `${slug}-${id}`;
  return {
    id,
    slug,
    pageSlug,
    name: property.name,
    city,
    area: (property.address?.streetAddress || city).split(',')[0],
    address: property.address || { '@type': 'PostalAddress', addressLocality: city, addressCountry: 'Israel' },
    type: inferType(property, description),
    price: Number(property.offers?.price) || 0,
    currency: property.offers?.priceCurrency || 'USD',
    guests: Number(property.containsPlace?.occupancy?.value) || 2,
    beds: bedroomOverrides[id] || Number(property.containsPlace?.numberOfRooms) || 1,
    baths: Number(property.containsPlace?.numberOfBathroomsTotal) || 1,
    description,
    amenities: inferAmenities(description),
    originalImages: property.image || [],
    sourceUrl,
    verifiedSource: 'Rentals Israel',
    importedAt: '2026-12-17'
  };
};

const imageExtension = (contentType = '') => contentType.includes('png') ? 'png' : contentType.includes('webp') ? 'webp' : 'jpg';

const downloadImage = async (property, imageUrl, index) => {
  const directory = path.join(root, 'public', 'property-images', String(property.id));
  await mkdir(directory, { recursive: true });
  const outputName = `${String(index + 1).padStart(2, '0')}.webp`;
  const outputPath = path.join(directory, outputName);
  try {
    await access(outputPath);
    return `property-images/${property.id}/${outputName}`;
  } catch {}
  const response = await fetch(imageUrl, { headers: { 'user-agent': 'KhotelStaysImporter/1.0' } });
  if (!response.ok) {
    console.warn(`\nSkipping unavailable image (${response.status}): ${imageUrl}`);
    return null;
  }
  const extension = imageExtension(response.headers.get('content-type') || '');
  const temporaryPath = path.join(directory, `.source-${index}.${extension}`);
  await writeFile(temporaryPath, Buffer.from(await response.arrayBuffer()));
  await run('magick', [temporaryPath, '-auto-orient', '-strip', '-resize', '1800x1800>', '-quality', '82', outputPath]);
  await rm(temporaryPath, { force: true });
  return `property-images/${property.id}/${outputName}`;
};

const pool = async (jobs, limit = 5) => {
  let cursor = 0;
  const workers = Array.from({ length: Math.min(limit, jobs.length) }, async () => {
    while (cursor < jobs.length) {
      const job = jobs[cursor++];
      await job();
    }
  });
  await Promise.all(workers);
};

const propertyPageHtml = (property) => {
  const canonical = `${targetSite}/properties/${property.pageSlug}/`;
  const socialImage = `${targetSite}/${property.images[0]}`;
  const titleText = property.name.toLowerCase().includes(property.city.toLowerCase())
    ? property.name
    : `${property.name} in ${property.city}`;
  const title = brandedTitle(titleText);
  const location = property.name.toLowerCase().includes(property.city.toLowerCase())
    ? property.area
    : `${property.area}, ${property.city}`;
  const description = shortDescription(`${property.name}, a vacation rental in ${location}. ${property.description}`);
  const vacationRental = {
    '@context': 'https://schema.org',
    '@type': 'VacationRental',
    '@id': `${canonical}#rental`,
    name: property.name,
    url: canonical,
    description: property.description,
    image: property.images.map((image) => `${targetSite}/${image}`),
    address: property.address,
    containsPlace: {
      '@type': 'Accommodation',
      occupancy: { '@type': 'QuantitativeValue', value: property.guests, unitCode: 'C62' },
      numberOfBedrooms: property.beds,
      numberOfBathroomsTotal: property.baths,
      amenityFeature: property.amenities.map((amenity) => ({ '@type': 'LocationFeatureSpecification', name: amenity, value: true }))
    },
    offers: {
      '@type': 'Offer',
      price: property.price,
      priceCurrency: property.currency,
      url: canonical
    },
    provider: { '@type': 'Organization', name: 'Khotel Stays', url: targetSite }
  };
  const breadcrumbs = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: targetSite },
      { '@type': 'ListItem', position: 2, name: `${property.city} stays`, item: `${targetSite}/stays/${property.city.toLowerCase()}/` },
      { '@type': 'ListItem', position: 3, name: property.name, item: canonical }
    ]
  };
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#19382f" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Khotel Stays" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${socialImage}" />
    <meta property="og:image:alt" content="${escapeHtml(`${property.name} in ${property.city}`)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${socialImage}" />
    <script type="application/ld+json">${JSON.stringify(vacationRental)}</script>
    <script type="application/ld+json">${JSON.stringify(breadcrumbs)}</script>
  </head>
  <body data-property-id="${property.id}">
    <div id="root"></div>
    <script type="module" src="/src/property-page.jsx"></script>
  </body>
</html>`;
};

const destinationPageHtml = (city, properties) => {
  const slug = city.toLowerCase();
  const canonical = `${targetSite}/stays/${slug}/`;
  const title = `Luxury Vacation Rentals in ${city} | Khotel Stays`;
  const description = `Browse ${properties.length} verified Khotel Stays vacation rentals in ${city}. Compare homes, villas and suites, then request availability by WhatsApp or email.`;
  const itemList = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: `${city} vacation rentals`,
    numberOfItems: properties.length,
    itemListElement: properties.map((property, index) => ({
      '@type': 'ListItem', position: index + 1, name: property.name,
      url: `${targetSite}/properties/${property.pageSlug}/`
    }))
  };
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#19382f" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="index,follow,max-image-preview:large" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Khotel Stays" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${targetSite}/${properties[0].images[0]}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(itemList)}</script>
  </head>
  <body data-city="${escapeHtml(city)}">
    <div id="root"></div>
    <script type="module" src="/src/destination-page.jsx"></script>
  </body>
</html>`;
};

const main = async () => {
  const sitemap = await fetchText(`${sourceSite}/sitemap.xml`);
  const sourceUrls = [...new Set([...sitemap.matchAll(/<loc>(https:\/\/rentals-israel\.com\/property\/[^<]+)<\/loc>/g)].map((match) => match[1]))];
  if (!sourceUrls.length) throw new Error('No property URLs found in Rentals Israel sitemap.');

  const properties = [];
  for (const [index, sourceUrl] of sourceUrls.entries()) {
    process.stdout.write(`\rReading property ${index + 1}/${sourceUrls.length}`);
    const html = await fetchText(sourceUrl);
    const rental = extractLd(html).find((entry) => entry['@type'] === 'VacationRental');
    if (!rental) throw new Error(`VacationRental structured data missing: ${sourceUrl}`);
    properties.push(normalize(rental, sourceUrl));
  }
  process.stdout.write('\n');

  for (const property of properties) {
    property.images = property.originalImages.map((_, index) => `property-images/${property.id}/${String(index + 1).padStart(2, '0')}.webp`);
  }
  const totalImages = properties.reduce((total, property) => total + property.originalImages.length, 0);
  let completed = 0;
  const imageJobs = [];
  for (const property of properties) {
    property.originalImages.forEach((imageUrl, index) => imageJobs.push(async () => {
      await downloadImage(property, imageUrl, index);
      completed += 1;
      process.stdout.write(`\rOptimized image ${completed}/${totalImages}`);
    }));
  }
  await pool(imageJobs, 5);
  process.stdout.write('\n');

  for (const property of properties) {
    const availableImages = [];
    for (const image of property.images) {
      try {
        await access(path.join(root, 'public', image));
        availableImages.push(image);
      } catch {}
    }
    property.images = availableImages;
    if (!property.images.length) throw new Error(`No usable images were downloaded for property ${property.id}.`);
  }

  const publicProperties = properties.map(({ originalImages, ...property }) => property);
  await writeFile(path.join(root, 'src', 'properties.generated.json'), `${JSON.stringify(publicProperties, null, 2)}\n`);

  for (const property of publicProperties) {
    const directory = path.join(root, 'properties', property.pageSlug);
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, 'index.html'), propertyPageHtml(property));
  }

  const cities = [...new Set(publicProperties.map((property) => property.city))];
  for (const city of cities) {
    const cityProperties = publicProperties.filter((property) => property.city === city);
    const directory = path.join(root, 'stays', city.toLowerCase());
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, 'index.html'), destinationPageHtml(city, cityProperties));
  }

  const urls = [
    targetSite,
    `${targetSite}/why-khotel.html`,
    `${targetSite}/homes/miron/villas/`,
    ...cities.map((city) => `${targetSite}/stays/${city.toLowerCase()}/`),
    ...publicProperties.map((property) => `${targetSite}/properties/${property.pageSlug}/`)
  ];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url, index) => `  <url><loc>${url}</loc><lastmod>2026-12-17</lastmod><changefreq>${index === 0 ? 'daily' : 'weekly'}</changefreq><priority>${index === 0 ? '1.0' : index < 5 ? '0.8' : '0.7'}</priority></url>`).join('\n')}\n</urlset>\n`;
  await mkdir(path.join(root, 'public'), { recursive: true });
  await writeFile(path.join(root, 'public', 'sitemap.xml'), sitemapXml);
  await writeFile(path.join(root, 'public', 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${targetSite}/sitemap.xml\n`);
  console.log(`Imported ${publicProperties.length} properties and ${publicProperties.reduce((total, property) => total + property.images.length, 0)} images.`);
};

await main();
