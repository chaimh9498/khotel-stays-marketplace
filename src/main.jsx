import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, Bath, BedDouble, CalendarDays, Check, ChevronDown, ChevronLeft,
  ChevronRight, Heart, House, KeyRound, Mail, MapPin, Menu, MessageCircle, Minus,
  Search, ShieldCheck, Sparkles, Users, X
} from 'lucide-react';
import './styles.css';
import { mediaUrl, nightlyRateRange, properties, propertyUrl } from './properties';

const money = (value, currency = 'USD') => new Intl.NumberFormat('en-US', {
  style: 'currency', currency, maximumFractionDigits: 0
}).format(value);

function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? 'logo--light' : ''}`} href="#top" aria-label="Khotel Stays home">
      <img className="logo-art" src={mediaUrl('assets/khotel-logo.png')} alt="" />
      <span>Khotel <em>Stays</em></span>
    </a>
  );
}

function Header({ onList }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="shell header-inner">
        <Logo light />
        <nav className={open ? 'nav nav--open' : 'nav'}>
          <a href="#stays" onClick={() => setOpen(false)}>Find a stay</a>
          <a href="#how" onClick={() => setOpen(false)}>How it works</a>
          <a href="#owners" onClick={() => setOpen(false)}>For owners</a>
        </nav>
        <div className="header-actions">
          <button className="text-button" onClick={onList}>List your property</button>
          <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Open menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function LuxuryFinder({ search, setSearch, onSearch }) {
  const [step, setStep] = useState(0);
  const steps = [
    { label: 'Destination', question: 'Where would you like to stay?' },
    { label: 'Arrival', question: 'When will you arrive?' },
    { label: 'Departure', question: 'When will you leave?' },
    { label: 'Guests', question: 'Who is joining you?' },
    { label: 'Experience', question: 'What would make the stay exceptional?' }
  ];
  const experiences = ['Any luxury', 'Sea view', 'Private pool', 'Old City', 'Walk to the beach'];
  const canContinue = step === 0 || step === 3 || step === 4 || (step === 1 ? search.checkIn : search.checkOut);
  const finish = () => { onSearch(); setStep(0); };
  return (
    <div className="finder-card" aria-label="Luxury stay finder">
      <div className="finder-progress" aria-hidden="true">{steps.map((item, index) => <span className={index <= step ? 'active' : ''} key={item.label} />)}</div>
      <div className="finder-question"><h2>{steps[step].question}</h2></div>
      <div className="finder-control">
        {step === 0 && <div className="choice-grid choice-grid--cities">{['All','Jerusalem','Tel Aviv','Safed','Tiberias'].map((city) => <button type="button" className={search.city === city ? 'selected' : ''} onClick={() => setSearch({ ...search, city })} key={city}><MapPin size={17} /> {city === 'All' ? 'Anywhere in Israel' : city}</button>)}</div>}
        {step === 1 && <label className="finder-input"><CalendarDays size={21} /><input autoFocus type="date" value={search.checkIn} onChange={(e) => setSearch({ ...search, checkIn: e.target.value, checkOut: '' })} /></label>}
        {step === 2 && <label className="finder-input"><CalendarDays size={21} /><input autoFocus type="date" min={search.checkIn} value={search.checkOut} onChange={(e) => setSearch({ ...search, checkOut: e.target.value })} /></label>}
        {step === 3 && <div className="guest-question"><button type="button" onClick={() => setSearch({ ...search, guests: Math.max(1, search.guests - 1) })}><Minus size={20} /></button><div><strong>{search.guests}</strong><span>guest{search.guests > 1 ? 's' : ''}</span></div><button type="button" onClick={() => setSearch({ ...search, guests: Math.min(16, search.guests + 1) })}>+</button></div>}
        {step === 4 && <div className="choice-grid choice-grid--experiences">{experiences.map((experience) => <button type="button" className={search.experience === experience ? 'selected' : ''} onClick={() => setSearch({ ...search, experience })} key={experience}>{experience}</button>)}</div>}
      </div>
      <div className="finder-actions">{step > 0 ? <button className="finder-back" type="button" onClick={() => setStep(step - 1)}><ChevronLeft size={18} /> Back</button> : <span />}<button className="finder-next" type="button" disabled={!canContinue} onClick={() => step === steps.length - 1 ? finish() : setStep(step + 1)}>{step === steps.length - 1 ? <>Show my stays <Search size={18} /></> : <>Next <ArrowRight size={18} /></>}</button></div>
    </div>
  );
}

function Hero({ search, setSearch, onSearch }) {
  return (
    <section className="hero" id="top" style={{ backgroundImage: `url(${mediaUrl('assets/khotel-hero.jpg')})` }}><div className="hero-shade" /><div className="shell hero-content">
      <LuxuryFinder search={search} setSearch={setSearch} onSearch={onSearch} />
    </div></section>
  );
}

function PropertyCard({ property, saved, onSave }) {
  const [photo, setPhoto] = useState(0);
  const nextPhoto = () => setPhoto((current) => (current + 1) % property.images.length);
  const previousPhoto = () => setPhoto((current) => (current - 1 + property.images.length) % property.images.length);
  return (
    <article className="property-card">
      <a className="property-card-hitbox" href={propertyUrl(property)} aria-label={`View ${property.name}`} />
      <div className="property-image-wrap">
        <img className="property-image" src={mediaUrl(property.images[photo])} alt={`${property.name} in ${property.city}`} loading="lazy" />
        <span className="property-tag">Verified listing</span>
        <button className={saved ? 'save saved' : 'save'} onClick={() => onSave(property.id)} aria-label={saved ? 'Remove saved property' : 'Save property'}>
          <Heart size={21} fill={saved ? 'currentColor' : 'none'} />
        </button>
        {property.images.length > 1 && <>
          <button className="image-previous" onClick={previousPhoto} aria-label="Previous photo"><ChevronLeft size={18} /></button>
          <button className="image-next" onClick={nextPhoto} aria-label="Next photo"><ChevronRight size={18} /></button>
          <div className="image-dots" aria-hidden="true">{property.images.slice(0, 5).map((image, index) => <span className={index === Math.min(photo, 4) ? 'active' : ''} key={image} />)}</div>
        </>}
      </div>
      <div className="property-content">
        <div className="property-line">
          <span>{property.city} · {property.area}</span>
          <span>{property.verifiedSource}</span>
        </div>
        <h3>{property.name}</h3>
        <p>{property.type} · {property.amenities[0] || 'Private residence'}</p>
        <div className="property-specs"><span><Users size={14} /> {property.guests} guests</span><span><BedDouble size={14} /> {property.beds} bedrooms</span><span><Bath size={14} /> {property.baths} baths</span></div>
        <div className="property-bottom">
          <div><strong>{money(property.price, property.currency)}</strong> <span>/ night</span></div>
          <span className="view-property">View property</span>
        </div>
      </div>
    </article>
  );
}

function Stays({ city, setCity, filtered, saved, onSave, search, hasSearched }) {
  const cities = ['All', 'Jerusalem', 'Tel Aviv', 'Safed', 'Tiberias'];
  return (
    <section className="section shell" id="stays">
      <div className="section-head"><div><div className="eyebrow">{hasSearched ? 'Your private shortlist' : 'The Khotel collection'}</div><h2>{hasSearched ? <>{filtered.length} exceptional stay{filtered.length === 1 ? '' : 's'} selected.</> : 'Homes worthy of the journey.'}</h2></div><a href="#stays">View all homes <ArrowRight size={17} /></a></div>
      {hasSearched && <div className="results-summary"><span><MapPin size={15} /> {search.city === 'All' ? 'Israel' : search.city}</span><span><CalendarDays size={15} /> {search.checkIn} — {search.checkOut}</span><span><Users size={15} /> {search.guests} guest{search.guests > 1 ? 's' : ''}</span><span><Sparkles size={15} /> {search.experience}</span><a href="#top">Edit search</a></div>}
      <div className="filter-row"><div className="city-tabs">{cities.map((item) => <button className={city === item ? 'active' : ''} onClick={() => setCity(item)} key={item}>{item}</button>)}</div><button className="filters-button">Filters <ChevronDown size={15} /></button></div>
      {filtered.length ? <div className="property-grid">{filtered.map((property) => <PropertyCard key={property.id} property={property} saved={saved.includes(property.id)} onSave={onSave} />)}</div> : <div className="empty-state"><Search size={28} /><h3>No exact match yet</h3><p>Try another destination or experience. Our concierge can also source a private stay for you.</p></div>}
    </section>
  );
}

function TrustStrip() {
  const items = [
    [ShieldCheck, 'Verified details', 'Property facts and source information are reviewed before publishing.'],
    [KeyRound, 'Direct requests', 'Ask about availability by WhatsApp or email before committing.'],
    [Sparkles, 'Curated homes', 'Search a focused collection of quality stays across Israel.'],
    [Users, 'Human confirmation', 'A real person confirms the dates, final price and next steps.']
  ];
  return (
    <section className="trust shell" id="how">
      {items.map(([Icon, title, text]) => (
        <div className="trust-item" key={title}><Icon size={24} /><div><h3>{title}</h3><p>{text}</p></div></div>
      ))}
    </section>
  );
}

function OwnerEstimator({ onList }) {
  const steps = [
    'Where is your property?',
    'What kind of property is it?',
    'How many bedrooms does it have?',
    'How many guests can it comfortably host?',
    'How would you describe its style?',
    'Which premium features does it offer?',
    'How many nights could it be available each month?'
  ];
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ city: 'Jerusalem', type: 'Apartment', beds: 2, guests: 4, style: 'Premium', features: [], nights: 18 });
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const toggleFeature = (feature) => update('features', form.features.includes(feature) ? form.features.filter((item) => item !== feature) : [...form.features, feature]);
  const range = useMemo(() => nightlyRateRange(form), [form]);
  const monthlyLow = Math.round(range.low * form.nights * .5 / 50) * 50;
  const monthlyHigh = Math.round(range.high * form.nights * .7 / 50) * 50;
  const result = step === steps.length;
  const choice = (key, options) => <div className="owner-choice-grid">{options.map((option) => <button type="button" className={form[key] === option ? 'selected' : ''} onClick={() => update(key, option)} key={option}>{option}</button>)}</div>;
  return (
    <div className="owner-estimator">
      <div className="calculator-head"><House size={22} /><span>Property earning estimate</span></div>
      <div className="owner-estimator-progress" aria-hidden="true">{steps.map((_, index) => <span className={index <= step ? 'active' : ''} key={index} />)}</div>
      {!result ? <>
        <h3>{steps[step]}</h3>
        <div className="owner-estimator-control">
          {step === 0 && choice('city', ['Jerusalem', 'Safed', 'Tiberias'])}
          {step === 1 && choice('type', ['Apartment', 'Villa', 'Penthouse', 'Suite'])}
          {step === 2 && <div className="owner-counter"><button onClick={() => update('beds', Math.max(1, form.beds - 1))}><Minus size={18} /></button><div><strong>{form.beds}</strong><span>bedroom{form.beds === 1 ? '' : 's'}</span></div><button onClick={() => update('beds', Math.min(12, form.beds + 1))}>+</button></div>}
          {step === 3 && <div className="owner-counter"><button onClick={() => update('guests', Math.max(1, form.guests - 1))}><Minus size={18} /></button><div><strong>{form.guests}</strong><span>guest{form.guests === 1 ? '' : 's'}</span></div><button onClick={() => update('guests', Math.min(30, form.guests + 1))}>+</button></div>}
          {step === 4 && choice('style', ['Comfortable', 'Premium', 'Exceptional'])}
          {step === 5 && <div className="owner-feature-grid">{['View', 'Balcony or garden', 'Pool or jacuzzi', 'Kosher / Shabbat ready', 'Parking or elevator'].map((feature) => <button type="button" className={form.features.includes(feature) ? 'selected' : ''} onClick={() => toggleFeature(feature)} key={feature}><Check size={15} /> {feature}</button>)}</div>}
          {step === 6 && <label className="owner-nights"><span><strong>{form.nights}</strong> available nights</span><input type="range" min="4" max="30" value={form.nights} onChange={(event) => update('nights', Number(event.target.value))} /></label>}
        </div>
        <div className="owner-estimator-actions">{step > 0 ? <button className="finder-back" onClick={() => setStep(step - 1)}><ChevronLeft size={18} /> Back</button> : <span />}<button className="finder-next" onClick={() => setStep(step + 1)}>Next <ArrowRight size={18} /></button></div>
      </> : <div className="owner-result">
        <span>Preliminary listed-rate estimate</span>
        <h3>{money(range.low)}–{money(range.high)} <small>/ night</small></h3>
        <div><span>Potential monthly gross</span><strong>{money(monthlyLow)}–{money(monthlyHigh)}</strong></div>
        <p>Based on {range.comparables} comparable Khotel inventory listings and an assumed 50–70% booking rate across your available nights. This is an initial range, not a guaranteed return.</p>
        <button onClick={onList}>Get my exact property review <ArrowRight size={17} /></button>
        <button className="owner-restart" onClick={() => setStep(0)}>Change my answers</button>
      </div>}
    </div>
  );
}

function OwnerSection({ onList }) {
  return (
    <section className="owner-section" id="owners">
      <div className="shell owner-grid">
        <div className="owner-copy">
          <div className="eyebrow eyebrow--light">For property owners</div>
          <h2>Your property should earn.<br /><i>Not sit empty.</i></h2>
          <p>List your home with Khotel Stays, reach guests looking for quality properties, and confirm every inquiry directly by WhatsApp or email.</p>
          <ul>
            <li><Check size={17} /> You choose when your home is available</li>
            <li><Check size={17} /> We present it to guests searching across Israel</li>
            <li><Check size={17} /> You approve availability and the final price</li>
          </ul>
          <button className="cream-button" onClick={onList}>List your property <ArrowRight size={18} /></button>
          <span className="owner-note">Free to apply · No commitment</span>
        </div>
        <OwnerEstimator onList={onList} />
      </div>
    </section>
  );
}

function Footer({ onList }) {
  return (
    <footer>
      <div className="shell footer-grid">
        <div><Logo light /><p>Exceptional short-term homes across Israel, available to request directly by WhatsApp or email.</p></div>
        <div><h4>Guests</h4><a href="#stays">Browse stays</a><a href="why-khotel.html">Why Khotel</a><a href="#footer">Guest support</a></div>
        <div><h4>Owners</h4><button onClick={onList}>List your property</button><a href="#owners">Income estimate</a><a href="#footer">Owner support</a></div>
        <div><h4>Destinations</h4><a href="homes/miron/villas/">Miron villas</a><a href="#stays">Jerusalem</a><a href="#stays">Tel Aviv</a><a href="#stays">Safed & Tiberias</a></div>
      </div>
      <div className="shell footer-bottom" id="footer"><span>© 2026 Khotel Stays</span><span>Privacy · Terms · Accessibility</span></div>
    </footer>
  );
}

function PropertyModal({ property, search, onClose }) {
  const nights = useMemo(() => !search.checkIn || !search.checkOut ? 3 : Math.max(1, Math.ceil((new Date(search.checkOut) - new Date(search.checkIn)) / 86400000)), [search.checkIn, search.checkOut]);
  const total = property.price * nights;
  const stayDates = search.checkIn && search.checkOut ? search.checkIn + ' to ' + search.checkOut : 'flexible dates';
  const inquiry = 'Hello Khotel Stays, I would like to request ' + property.name + ' in ' + property.city + ' for ' + stayDates + ', for ' + search.guests + ' guest' + (search.guests > 1 ? 's' : '') + '. Please confirm availability and the final price.';
  const whatsappUrl = 'https://wa.me/19293410448?text=' + encodeURIComponent(inquiry);
  const emailUrl = 'mailto:khotelstays@gmail.com?subject=' + encodeURIComponent('Booking request — ' + property.name) + '&body=' + encodeURIComponent(inquiry);
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><div className="booking-modal property-modal">
      <button className="modal-close" onClick={onClose} aria-label="Close property details"><X /></button>
      <div className="booking-photo"><img src={property.image} alt={property.name + ' in ' + property.city} /><span>Verified listing · {property.city}</span></div>
      <div className="booking-body"><div className="property-modal-scroll"><div className="eyebrow">Private residence</div><h2>{property.name}</h2><p className="booking-meta"><MapPin size={15} /> {property.area}, {property.city}</p><p className="property-description">{property.description}</p>
        <div className="modal-specs"><div><Users size={19} /><strong>{property.guests}</strong><span>Guests</span></div><div><BedDouble size={19} /><strong>{property.beds}</strong><span>Bedrooms</span></div><div><Bath size={19} /><strong>{property.baths}</strong><span>Bathrooms</span></div><div><House size={19} /><strong>{property.type}</strong><span>Property type</span></div></div>
        <div className="amenities-block"><h3>Signature details</h3><div>{property.amenities.map((amenity) => <span key={amenity}><Check size={14} /> {amenity}</span>)}</div></div></div>
        <div className="booking-panel"><div className="booking-price"><span>Published-rate estimate</span><strong>{money(total, property.currency)}</strong><small>{money(property.price, property.currency)} × {nights} nights</small></div><div className="booking-summary"><span><CalendarDays size={15} /> {stayDates}</span><span><Users size={15} /> {search.guests} guest{search.guests > 1 ? 's' : ''}</span></div><a className="booking-choice whatsapp-choice" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Book with WhatsApp</a><a className="booking-choice email-choice" href={emailUrl}><Mail size={19} /> Book with email</a><small className="booking-note">No payment now. Khotel confirms availability, dates and the final price before booking.</small></div>
      </div>
    </div></div>
  );
}

function ListModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ city: '', type: '', bedrooms: '2', name: '', email: '', phone: '', note: '' });
  const update = (key, value) => setForm({ ...form, [key]: value });
  const next = (e) => {
    e.preventDefault();
    if (step < 2) return setStep(2);
    const message = [
      'Hello Khotel Stays, I would like to list my property.',
      `City: ${form.city}`,
      `Property type: ${form.type}`,
      `Bedrooms: ${form.bedrooms}`,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone / WhatsApp: ${form.phone}`,
      form.note ? `Additional details: ${form.note}` : ''
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/19293410448?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setDone(true);
  };
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="list-modal">
        <button className="modal-close" onClick={onClose}><X /></button>
        {done ? <div className="success-state"><div className="success-icon"><Check /></div><div className="eyebrow">WhatsApp ready</div><h2>Send your property details.</h2><p>Thanks, {form.name}. WhatsApp has opened with your information. Press send there and Khotel can review your property.</p><button onClick={onClose}>Done</button></div> : <>
          <div className="list-modal-head"><Logo /><div className="step-label">Step {step} of 2</div><div className="progress"><span style={{ width: `${step * 50}%` }} /></div></div>
          <div className="list-body">
            <div className="eyebrow">List with Khotel</div>
            <h2>{step === 1 ? 'Tell us about your property.' : 'Where can we reach you?'}</h2>
            <p>{step === 1 ? 'A few details are enough to start. Our team will handle the rest with you.' : 'We’ll prepare a free initial review and discuss earning potential.'}</p>
            <form onSubmit={next}>
              {step === 1 ? <>
                <label>City<select required value={form.city} onChange={(e) => update('city', e.target.value)}><option value="">Select a city</option><option>Jerusalem</option><option>Tel Aviv</option><option>Safed</option><option>Tiberias</option><option>Other</option></select></label>
                <label>Property type<select required value={form.type} onChange={(e) => update('type', e.target.value)}><option value="">Select a type</option><option>Apartment</option><option>House</option><option>Villa</option><option>Penthouse</option><option>Guesthouse</option></select></label>
                <label>Bedrooms<select value={form.bedrooms} onChange={(e) => update('bedrooms', e.target.value)}>{[1,2,3,4,5,6,7,8].map(n => <option key={n}>{n}{n === 8 ? '+' : ''}</option>)}</select></label>
              </> : <>
                <label>Your name<input required placeholder="Full name" value={form.name} onChange={(e) => update('name', e.target.value)} /></label>
                <label>Email<input required type="email" placeholder="you@email.com" value={form.email} onChange={(e) => update('email', e.target.value)} /></label>
                <label>Phone / WhatsApp<input required placeholder="+972 ..." value={form.phone} onChange={(e) => update('phone', e.target.value)} /></label>
                <label>Anything we should know? <span className="optional">Optional</span><textarea placeholder="Location, special features, current listing..." value={form.note} onChange={(e) => update('note', e.target.value)} /></label>
              </>}
              <div className="modal-actions">{step > 1 && <button type="button" className="back-button" onClick={() => setStep(1)}><ChevronLeft size={17} /> Back</button>}<button className="primary-wide" type="submit">{step === 1 ? 'Continue' : 'Send property details'} <ArrowRight size={17} /></button></div>
            </form>
          </div>
        </>}
      </div>
    </div>
  );
}

function App() {
  const [city, setCity] = useState('All');
  const [saved, setSaved] = useState([]);
  const [listing, setListing] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [search, setSearch] = useState({ city: 'All', checkIn: '', checkOut: '', guests: 2, experience: 'Any luxury' });
  const experienceMatches = (property) => { if (search.experience === 'Any luxury') return true; const terms = (property.type + ' ' + property.description + ' ' + property.amenities.join(' ')).toLowerCase(); if (search.experience === 'Old City') return terms.includes('old city') || terms.includes('historic'); return terms.includes(search.experience.toLowerCase()); };
  const filtered = properties.filter((p) => (city === 'All' || p.city === city) && p.guests >= search.guests && experienceMatches(p));
  const onSearch = () => { setCity(search.city); setHasSearched(true); window.setTimeout(() => document.querySelector('#stays')?.scrollIntoView({ behavior: 'smooth' }), 50); };
  const toggleSave = (id) => setSaved((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  useEffect(() => { document.body.style.overflow = listing ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [listing]);
  return <><Header onList={() => setListing(true)} /><main><Hero search={search} setSearch={setSearch} onSearch={onSearch} onList={() => setListing(true)} /><Stays city={city} setCity={setCity} filtered={filtered} saved={saved} onSave={toggleSave} search={search} hasSearched={hasSearched} /><TrustStrip /><OwnerSection onList={() => setListing(true)} /></main><Footer onList={() => setListing(true)} />{listing && <ListModal onClose={() => setListing(false)} />}</>;
}

createRoot(document.getElementById('root')).render(<App />);
