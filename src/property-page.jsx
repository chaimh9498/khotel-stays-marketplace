import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowLeft, ArrowRight, Bath, BedDouble, CalendarDays, Check, ChevronLeft,
  ChevronRight, Grid3X3, House, Mail, MapPin, MessageCircle, Users, X
} from 'lucide-react';
import './styles.css';
import './property-page.css';
import { destinationUrl, mediaUrl, properties, propertyUrl, siteBase } from './properties';

const money = (value, currency = 'USD') => new Intl.NumberFormat('en-US', {
  style: 'currency', currency, maximumFractionDigits: 0
}).format(value);

function Brand() {
  return <a className="detail-brand" href={siteBase()} aria-label="Khotel Stays home"><span className="detail-brand-mark">K</span><strong>Khotel <i>Stays</i></strong></a>;
}

function Gallery({ property }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const previous = () => setActive((current) => (current - 1 + property.images.length) % property.images.length);
  const next = () => setActive((current) => (current + 1) % property.images.length);

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
      if (event.key === 'ArrowLeft') previous();
      if (event.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKeyDown); };
  }, [open, property.images.length]);

  const visible = property.images.slice(0, 5);
  return <>
    <section className="detail-gallery" aria-label={`${property.name} photo gallery`}>
      <button className="detail-gallery-main" type="button" onClick={() => { setActive(0); setOpen(true); }}>
        <img src={mediaUrl(visible[0])} alt={`${property.name} exterior or interior`} />
      </button>
      <div className="detail-gallery-side">
        {visible.slice(1).map((image, index) => <button type="button" onClick={() => { setActive(index + 1); setOpen(true); }} key={image}><img src={mediaUrl(image)} alt={`${property.name} photo ${index + 2}`} /></button>)}
      </div>
      <button className="show-all" type="button" onClick={() => setOpen(true)}><Grid3X3 size={16} /> Show all {property.images.length} photos</button>
    </section>
    {open && <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label={`${property.name} photos`}>
      <button className="lightbox-close" type="button" onClick={() => setOpen(false)} aria-label="Close photos"><X /></button>
      <div className="lightbox-count">{active + 1} / {property.images.length}</div>
      <button className="lightbox-arrow lightbox-previous" type="button" onClick={previous} aria-label="Previous photo"><ChevronLeft /></button>
      <img src={mediaUrl(property.images[active])} alt={`${property.name} photo ${active + 1}`} />
      <button className="lightbox-arrow lightbox-next" type="button" onClick={next} aria-label="Next photo"><ChevronRight /></button>
    </div>}
  </>;
}

function InquiryPanel({ property }) {
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [guests, setGuests] = useState(Math.min(2, property.guests));
  const dates = arrival && departure ? `${arrival} to ${departure}` : 'flexible dates';
  const message = `Hello Khotel Stays, I would like to request ${property.name} in ${property.city} for ${dates}, for ${guests} guest${guests === 1 ? '' : 's'}. Please confirm availability and the final price.`;
  const whatsapp = `https://wa.me/19293410448?text=${encodeURIComponent(message)}`;
  const email = `mailto:khotelstays@gmail.com?subject=${encodeURIComponent(`Stay request — ${property.name}`)}&body=${encodeURIComponent(message)}`;
  return <aside className="detail-inquiry">
    <div className="detail-price"><strong>{money(property.price, property.currency)}</strong><span> / night</span><small>Published nightly rate</small></div>
    <div className="inquiry-dates">
      <label><span>Arrival</span><input type="date" value={arrival} onChange={(event) => { setArrival(event.target.value); if (departure && departure <= event.target.value) setDeparture(''); }} /></label>
      <label><span>Departure</span><input type="date" min={arrival} value={departure} onChange={(event) => setDeparture(event.target.value)} /></label>
    </div>
    <label className="inquiry-guests"><span>Guests</span><select value={guests} onChange={(event) => setGuests(Number(event.target.value))}>{Array.from({ length: property.guests }, (_, index) => <option value={index + 1} key={index + 1}>{index + 1} guest{index ? 's' : ''}</option>)}</select></label>
    <a className="inquiry-whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Request with WhatsApp</a>
    <a className="inquiry-email" href={email}><Mail size={18} /> Request with email</a>
    <p>No payment now. Availability, dates and the final price are confirmed directly before booking.</p>
  </aside>;
}

function RelatedHomes({ property }) {
  const related = properties.filter((item) => item.city === property.city && item.id !== property.id).slice(0, 3);
  if (!related.length) return null;
  return <section className="related-homes shell">
    <div className="related-head"><div><span>More in {property.city}</span><h2>Continue exploring.</h2></div><a href={destinationUrl(property.city)}>All {property.city} stays <ArrowRight size={17} /></a></div>
    <div className="related-grid">{related.map((item) => <a className="related-card" href={propertyUrl(item)} key={item.id}><img src={mediaUrl(item.images[0])} alt={`${item.name} in ${item.city}`} /><span>{item.city} · {item.area}</span><h3>{item.name}</h3><p>{money(item.price, item.currency)} / night · {item.guests} guests</p></a>)}</div>
  </section>;
}

function PropertyPage() {
  const propertyId = Number(document.body.dataset.propertyId);
  const property = useMemo(() => properties.find((item) => item.id === propertyId), [propertyId]);
  if (!property) return <main className="detail-error"><h1>Property not found</h1><a href={siteBase()}>Return to Khotel Stays</a></main>;
  return <>
    <header className="detail-header"><div className="shell detail-header-inner"><Brand /><nav><a href={siteBase()}>Find a stay</a><a href={destinationUrl(property.city)}>{property.city}</a><a href={`${siteBase()}why-khotel.html`}>Why Khotel</a></nav><a className="detail-owner-link" href={`${siteBase()}#owners`}>List your property</a></div></header>
    <main>
      <div className="shell detail-breadcrumbs"><a href={siteBase()}>Home</a><span>/</span><a href={destinationUrl(property.city)}>{property.city} stays</a><span>/</span><span>{property.name}</span></div>
      <section className="shell detail-title"><div><span className="detail-kicker">Verified vacation rental</span><h1>{property.name}</h1><p><MapPin size={16} /> {property.area}, {property.city}, Israel</p></div><a href={destinationUrl(property.city)}><ArrowLeft size={16} /> All {property.city} stays</a></section>
      <div className="shell"><Gallery property={property} /></div>
      <section className="shell detail-layout">
        <article className="detail-copy">
          <div className="detail-summary"><div><Users /><strong>{property.guests}</strong><span>Guests</span></div><div><BedDouble /><strong>{property.beds}</strong><span>Bedrooms</span></div><div><Bath /><strong>{property.baths}</strong><span>Bathrooms</span></div><div><House /><strong>{property.type}</strong><span>Property type</span></div></div>
          <div className="detail-section"><h2>About this stay</h2><p>{property.description}</p></div>
          <div className="detail-section"><h2>What this home offers</h2>{property.amenities.length ? <div className="detail-amenities">{property.amenities.map((amenity) => <span key={amenity}><Check size={17} /> {amenity}</span>)}</div> : <p>Property details and available amenities will be confirmed with your inquiry.</p>}</div>
          <div className="detail-section detail-confirm"><CalendarDays /><div><h2>Confirm before you book</h2><p>Khotel Stays will confirm current availability, exact dates and the final price directly with you by WhatsApp or email.</p></div></div>
        </article>
        <InquiryPanel property={property} />
      </section>
      <RelatedHomes property={property} />
    </main>
    <footer className="detail-footer"><div className="shell"><Brand /><p>Exceptional short-term homes across Israel, available to request directly.</p><div><a href={siteBase()}>Browse stays</a><a href={`${siteBase()}why-khotel.html`}>Why Khotel</a><a href={`${siteBase()}#owners`}>For owners</a></div></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<PropertyPage />);
