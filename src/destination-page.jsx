import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, Bath, BedDouble, MapPin, Users } from 'lucide-react';
import './styles.css';
import './property-page.css';
import { destinationUrl, mediaUrl, properties, propertyUrl, siteBase } from './properties';

const cityCopy = {
  Jerusalem: 'Explore private apartments, penthouses and larger residences across Jerusalem. Compare space, location and published rates before requesting your dates directly.',
  Safed: 'Discover character-filled suites, villas and estates in Safed, including homes near the Old City and Artists’ Quarter with rooftop, pool and scenic-view options.',
  Tiberias: 'Browse private vacation rentals in Tiberias with access to the Sea of Galilee, including family stays and homes with outdoor space.'
};

const money = (value, currency = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value);

function DestinationPage() {
  const city = document.body.dataset.city;
  const stays = properties.filter((property) => property.city === city);
  return <>
    <header className="detail-header"><div className="shell detail-header-inner"><a className="detail-brand" href={siteBase()}><span className="detail-brand-mark">K</span><strong>Khotel <i>Stays</i></strong></a><nav><a href={siteBase()}>Find a stay</a>{['Jerusalem', 'Safed', 'Tiberias'].map((item) => <a className={item === city ? 'active' : ''} href={destinationUrl(item)} key={item}>{item}</a>)}</nav><a className="detail-owner-link" href={`${siteBase()}#owners`}>List your property</a></div></header>
    <main>
      <section className="destination-hero"><div className="shell"><span>Luxury vacation rentals in Israel</span><h1>Vacation rentals in <i>{city}</i></h1><p>{cityCopy[city] || `Browse quality short-term rentals in ${city}, then request availability directly.`}</p><div><MapPin size={16} /> {stays.length} available listing{stays.length === 1 ? '' : 's'} in the collection</div></div></section>
      <section className="shell destination-results">
        <div className="destination-intro"><div><span>Stay your way</span><h2>Find the right home in {city}.</h2></div><p>Open any listing to review every photo, complete property details and published pricing. Khotel Stays confirms availability and final terms by WhatsApp or email.</p></div>
        <div className="destination-grid">{stays.map((property) => <a className="destination-card" href={propertyUrl(property)} key={property.id}>
          <div><img src={mediaUrl(property.images[0])} alt={`${property.name} vacation rental in ${property.city}`} loading="lazy" /><span>Verified listing</span></div>
          <small>{property.area}, {property.city}</small><h2>{property.name}</h2><p>{property.type} · {property.amenities[0] || 'Private residence'}</p>
          <div className="destination-specs"><span><Users /> {property.guests}</span><span><BedDouble /> {property.beds}</span><span><Bath /> {property.baths}</span></div>
          <footer><strong>{money(property.price, property.currency)} <small>/ night</small></strong><span>View home <ArrowRight /></span></footer>
        </a>)}</div>
      </section>
    </main>
    <footer className="detail-footer"><div className="shell"><a className="detail-brand" href={siteBase()}><span className="detail-brand-mark">K</span><strong>Khotel <i>Stays</i></strong></a><p>Exceptional short-term homes across Israel.</p><div><a href={siteBase()}>Browse all stays</a><a href={`${siteBase()}why-khotel.html`}>Why Khotel</a><a href={`${siteBase()}#owners`}>For owners</a></div></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<DestinationPage />);
