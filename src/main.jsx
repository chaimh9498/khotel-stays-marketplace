import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, Bath, BedDouble, CalendarDays, Check, ChevronDown, ChevronLeft,
  ChevronRight, CircleUserRound, Heart, House, KeyRound, Mail, MapPin, Menu, MessageCircle, Minus,
  Search, ShieldCheck, Sparkles, Star, Users, WalletCards, X
} from 'lucide-react';
import './styles.css';

const properties = [
  {
    id: 1,
    name: 'The Mamilla Terrace',
    city: 'Jerusalem',
    area: 'Mamilla',
    type: 'Entire apartment',
    price: 1280,
    guests: 6,
    beds: 3,
    baths: 2,
    rating: 4.97,
    reviews: 61,
    tag: 'Guest favourite',
    image: 'https://khotelstays.com/assets/property-1-CS5YXHOt.jpg',
    feature: 'Old City view',
    size: 240,
    description: 'A refined residence above Mamilla with a private terrace, generous entertaining spaces and uninterrupted views toward Jerusalem’s Old City walls.',
    amenities: ['Old City view', 'Private terrace', 'Concierge', 'Premium kitchen', 'Shabbat friendly']
  },
  {
    id: 2,
    name: 'Blue Horizon Penthouse',
    city: 'Tel Aviv',
    area: 'Hilton Beach',
    type: 'Entire penthouse',
    price: 1690,
    guests: 5,
    beds: 2,
    baths: 2,
    rating: 4.99,
    reviews: 43,
    tag: 'Rare find',
    image: 'https://khotelstays.com/assets/property-2-B70DpP-y.jpg',
    feature: 'Sea view',
    size: 210,
    description: 'A light-filled penthouse overlooking the Mediterranean, designed for effortless indoor-outdoor living steps from Hilton Beach.',
    amenities: ['Sea view', 'Rooftop terrace', 'Beach access', 'Designer kitchen', 'Private parking']
  },
  {
    id: 3,
    name: 'Stone Courtyard House',
    city: 'Jerusalem',
    area: 'German Colony',
    type: 'Entire home',
    price: 940,
    guests: 8,
    beds: 4,
    baths: 2.5,
    rating: 4.93,
    reviews: 38,
    tag: 'Family pick',
    image: 'https://khotelstays.com/assets/property-3-CDmjuAtm.jpg',
    feature: 'Private courtyard',
    size: 320,
    description: 'An elegant family home in the German Colony with original Jerusalem stone, expansive rooms and a secluded courtyard for private gatherings.',
    amenities: ['Private courtyard', 'Family sized', 'Chef kitchen', 'Shabbat friendly', 'Quiet street'],
    crop: 'right'
  },
  {
    id: 4,
    name: 'Neve Tzedek Loft',
    city: 'Tel Aviv',
    area: 'Neve Tzedek',
    type: 'Design loft',
    price: 790,
    guests: 4,
    beds: 2,
    baths: 1,
    rating: 4.95,
    reviews: 29,
    tag: 'New',
    image: 'https://khotelstays.com/assets/property-4-Bx3g2WxI.jpg',
    feature: 'Walk to the beach',
    size: 145,
    description: 'A carefully curated design loft in historic Neve Tzedek, combining gallery-like interiors with the best of Tel Aviv at your doorstep.',
    amenities: ['Walk to the beach', 'Design interior', 'Balcony', 'Smart home', 'Workspace'],
    crop: 'left'
  },
  {
    id: 5,
    name: 'Galilee Family Villa',
    city: 'Tiberias',
    area: 'Kinneret',
    type: 'Entire villa',
    price: 1120,
    guests: 10,
    beds: 5,
    baths: 3,
    rating: 4.91,
    reviews: 26,
    tag: 'Pool',
    image: 'https://khotelstays.com/assets/property-1-CS5YXHOt.jpg',
    feature: 'Kinneret view',
    size: 380,
    description: 'A private Galilee villa created for memorable family escapes, with generous grounds and panoramic views across the Kinneret.',
    amenities: ['Private pool', 'Kinneret view', 'Large garden', 'Outdoor dining', 'Family sized'],
    crop: 'center'
  },
  {
    id: 6,
    name: 'Artists’ Quarter Hideaway',
    city: 'Safed',
    area: 'Old City',
    type: 'Stone guesthouse',
    price: 610,
    guests: 4,
    beds: 2,
    baths: 1,
    rating: 4.96,
    reviews: 47,
    tag: 'Peaceful',
    image: 'https://khotelstays.com/assets/property-2-B70DpP-y.jpg',
    feature: 'Historic quarter',
    size: 120,
    description: 'A peaceful stone hideaway woven into Safed’s Artists’ Quarter, combining historic character with discreet modern comfort.',
    amenities: ['Historic quarter', 'Mountain view', 'Private courtyard', 'Shabbat friendly', 'Workspace'],
    crop: 'right'
  }
];

const money = (value) => new Intl.NumberFormat('en-IL', {
  style: 'currency', currency: 'ILS', maximumFractionDigits: 0
}).format(value);

function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? 'logo--light' : ''}`} href="#top" aria-label="Khotel Stays home">
      <img className="logo-art" src="https://khotelstays.com/assets/villa-logo-CDkounKh.png" alt="" />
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
          <button className="account-button" aria-label="Account"><CircleUserRound size={22} /></button>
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
      <div className="finder-topline"><div><Sparkles size={15} /> Private stay concierge</div><span>{step + 1} / {steps.length}</span></div>
      <div className="finder-progress" aria-hidden="true">{steps.map((item, index) => <span className={index <= step ? 'active' : ''} key={item.label} />)}</div>
      <div className="finder-question"><span>{steps[step].label}</span><h2>{steps[step].question}</h2></div>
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

function Hero({ search, setSearch, onSearch, onList }) {
  return (
    <section className="hero" id="top"><div className="hero-shade" /><div className="shell hero-content">
      <div className="hero-copy"><div className="eyebrow eyebrow--light"><Sparkles size={15} /> Israel’s private collection of exceptional homes</div><h1>Arrive as a guest.<br /><i>Live exceptionally.</i></h1><p>Ultra-luxury short stays, personally selected and supported by a private local concierge.</p></div>
      <LuxuryFinder search={search} setSearch={setSearch} onSearch={onSearch} />
      <div className="hero-owner"><span>Own an exceptional home in Israel?</span><button onClick={onList}>See what it could earn <ArrowRight size={16} /></button></div>
    </div></section>
  );
}

function PropertyCard({ property, saved, onSave, onBook }) {
  return (
    <article className="property-card">
      <div className="property-image-wrap">
        <img className={`property-image crop-${property.crop || 'center'}`} src={property.image} alt={`${property.name} in ${property.city}`} />
        <span className="property-tag">{property.tag}</span>
        <button className={saved ? 'save saved' : 'save'} onClick={() => onSave(property.id)} aria-label="Save property">
          <Heart size={21} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <button className="image-next" aria-label="Next photo"><ChevronRight size={18} /></button>
      </div>
      <div className="property-content">
        <div className="property-line">
          <span>{property.city} · {property.area}</span>
          <span><Star size={14} fill="currentColor" /> {property.rating}</span>
        </div>
        <h3>{property.name}</h3>
        <p>{property.type} · {property.feature}</p>
        <div className="property-specs"><span><Users size={14} /> {property.guests}</span><span><BedDouble size={14} /> {property.beds}</span><span><Bath size={14} /> {property.baths}</span><span><House size={14} /> {property.size} m²</span></div>
        <div className="property-bottom">
          <div><strong>{money(property.price)}</strong> <span>/ night</span></div>
          <button onClick={() => onBook(property)}>Review home</button>
        </div>
      </div>
    </article>
  );
}

function Stays({ city, setCity, filtered, saved, onSave, onBook, search, hasSearched }) {
  const cities = ['All', 'Jerusalem', 'Tel Aviv', 'Safed', 'Tiberias'];
  return (
    <section className="section shell" id="stays">
      <div className="section-head"><div><div className="eyebrow">{hasSearched ? 'Your private shortlist' : 'The Khotel collection'}</div><h2>{hasSearched ? <>{filtered.length} exceptional stay{filtered.length === 1 ? '' : 's'} selected.</> : 'Homes worthy of the journey.'}</h2></div><a href="#stays">View all homes <ArrowRight size={17} /></a></div>
      {hasSearched && <div className="results-summary"><span><MapPin size={15} /> {search.city === 'All' ? 'Israel' : search.city}</span><span><CalendarDays size={15} /> {search.checkIn} — {search.checkOut}</span><span><Users size={15} /> {search.guests} guest{search.guests > 1 ? 's' : ''}</span><span><Sparkles size={15} /> {search.experience}</span><a href="#top">Edit search</a></div>}
      <div className="filter-row"><div className="city-tabs">{cities.map((item) => <button className={city === item ? 'active' : ''} onClick={() => setCity(item)} key={item}>{item}</button>)}</div><button className="filters-button">Filters <ChevronDown size={15} /></button></div>
      {filtered.length ? <div className="property-grid">{filtered.map((property) => <PropertyCard key={property.id} property={property} saved={saved.includes(property.id)} onSave={onSave} onBook={onBook} />)}</div> : <div className="empty-state"><Search size={28} /><h3>No exact match yet</h3><p>Try another destination or experience. Our concierge can also source a private stay for you.</p></div>}
    </section>
  );
}

function TrustStrip() {
  const items = [
    [ShieldCheck, 'Personally checked', 'Every home meets our stay-ready standard.'],
    [KeyRound, 'Smooth arrival', 'Clear check-in and local help when needed.'],
    [Sparkles, 'Hotel-level clean', 'Professional turnovers and quality linens.'],
    [Users, 'Real human support', 'A local team is reachable throughout your stay.']
  ];
  return (
    <section className="trust shell" id="how">
      {items.map(([Icon, title, text]) => (
        <div className="trust-item" key={title}><Icon size={24} /><div><h3>{title}</h3><p>{text}</p></div></div>
      ))}
    </section>
  );
}

function OwnerSection({ onList }) {
  const [nights, setNights] = useState(16);
  const [rate, setRate] = useState(850);
  const estimate = nights * rate;
  return (
    <section className="owner-section" id="owners">
      <div className="shell owner-grid">
        <div className="owner-copy">
          <div className="eyebrow eyebrow--light">For property owners</div>
          <h2>Your property should earn.<br /><i>Not sit empty.</i></h2>
          <p>List with Khotel Stays and we’ll help with presentation, pricing, guest care and every detail between check-in and checkout.</p>
          <ul>
            <li><Check size={17} /> You choose when your home is available</li>
            <li><Check size={17} /> We market it to guests looking for quality</li>
            <li><Check size={17} /> Local support, cleaning and guest screening</li>
          </ul>
          <button className="cream-button" onClick={onList}>List your property <ArrowRight size={18} /></button>
          <span className="owner-note">Free to apply · No commitment</span>
        </div>
        <div className="calculator">
          <div className="calculator-head"><WalletCards size={22} /><span>Income estimator</span></div>
          <h3>What could your home earn?</h3>
          <label>
            <span>Available nights per month <b>{nights}</b></span>
            <input type="range" min="4" max="30" value={nights} onChange={(e) => setNights(+e.target.value)} />
          </label>
          <label>
            <span>Estimated nightly rate</span>
            <div className="rate-input"><span>₪</span><input type="number" min="300" step="50" value={rate} onChange={(e) => setRate(+e.target.value || 0)} /></div>
          </label>
          <div className="estimate"><span>Estimated monthly revenue</span><strong>{money(estimate)}</strong><small>Before management fees and expenses</small></div>
          <button onClick={onList}>Get a free property review</button>
        </div>
      </div>
    </section>
  );
}

function Footer({ onList }) {
  return (
    <footer>
      <div className="shell footer-grid">
        <div><Logo light /><p>Exceptional short-term homes across Israel, managed with hotel-level care.</p></div>
        <div><h4>Guests</h4><a href="#stays">Browse stays</a><a href="#how">Why Khotel</a><a href="#footer">Guest support</a></div>
        <div><h4>Owners</h4><button onClick={onList}>List your property</button><a href="#owners">Income estimate</a><a href="#footer">Owner support</a></div>
        <div><h4>Destinations</h4><a href="#stays">Jerusalem</a><a href="#stays">Tel Aviv</a><a href="#stays">Safed & Tiberias</a></div>
      </div>
      <div className="shell footer-bottom" id="footer"><span>© 2026 Khotel Stays</span><span>Privacy · Terms · Accessibility</span></div>
    </footer>
  );
}

function PropertyModal({ property, search, onClose }) {
  const nights = useMemo(() => !search.checkIn || !search.checkOut ? 3 : Math.max(1, Math.ceil((new Date(search.checkOut) - new Date(search.checkIn)) / 86400000)), [search.checkIn, search.checkOut]);
  const total = property.price * nights + 650;
  const stayDates = search.checkIn && search.checkOut ? search.checkIn + ' to ' + search.checkOut : 'flexible dates';
  const inquiry = 'Hello Khotel Stays, I would like to request ' + property.name + ' in ' + property.city + ' for ' + stayDates + ', for ' + search.guests + ' guest' + (search.guests > 1 ? 's' : '') + '. Please confirm availability and the final price.';
  const whatsappUrl = 'https://wa.me/?text=' + encodeURIComponent(inquiry);
  const emailUrl = 'mailto:?subject=' + encodeURIComponent('Booking request — ' + property.name) + '&body=' + encodeURIComponent(inquiry);
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><div className="booking-modal property-modal">
      <button className="modal-close" onClick={onClose} aria-label="Close property details"><X /></button>
      <div className="booking-photo"><img src={property.image} alt={property.name + ' in ' + property.city} /><span>{property.tag} · {property.city}</span></div>
      <div className="booking-body"><div className="property-modal-scroll"><div className="eyebrow">Private residence</div><h2>{property.name}</h2><p className="booking-meta"><MapPin size={15} /> {property.area}, {property.city} <Star size={14} fill="currentColor" /> {property.rating} ({property.reviews})</p><p className="property-description">{property.description}</p>
        <div className="modal-specs"><div><Users size={19} /><strong>{property.guests}</strong><span>Guests</span></div><div><BedDouble size={19} /><strong>{property.beds}</strong><span>Bedrooms</span></div><div><Bath size={19} /><strong>{property.baths}</strong><span>Bathrooms</span></div><div><House size={19} /><strong>{property.size}</strong><span>Square metres</span></div></div>
        <div className="amenities-block"><h3>Signature details</h3><div>{property.amenities.map((amenity) => <span key={amenity}><Check size={14} /> {amenity}</span>)}</div></div></div>
        <div className="booking-panel"><div className="booking-price"><span>Estimated stay</span><strong>{money(total)}</strong><small>{money(property.price)} × {nights} nights + private guest care</small></div><div className="booking-summary"><span><CalendarDays size={15} /> {stayDates}</span><span><Users size={15} /> {search.guests} guest{search.guests > 1 ? 's' : ''}</span></div><a className="booking-choice whatsapp-choice" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Book with WhatsApp</a><a className="booking-choice email-choice" href={emailUrl}><Mail size={19} /> Book with email</a><small className="booking-note">No payment now. Your private concierge confirms availability and the final rate first.</small></div>
      </div>
    </div></div>
  );
}

function ListModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ city: '', type: '', bedrooms: '2', name: '', email: '', phone: '', note: '' });
  const update = (key, value) => setForm({ ...form, [key]: value });
  const next = (e) => { e.preventDefault(); step < 2 ? setStep(2) : setDone(true); };
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="list-modal">
        <button className="modal-close" onClick={onClose}><X /></button>
        {done ? <div className="success-state"><div className="success-icon"><Check /></div><div className="eyebrow">Application sent</div><h2>Let’s make your home work harder.</h2><p>Thanks, {form.name}. We’ll review the property details and contact you within one business day.</p><button onClick={onClose}>Done</button></div> : <>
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
  const [booking, setBooking] = useState(null);
  const [listing, setListing] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [search, setSearch] = useState({ city: 'All', checkIn: '', checkOut: '', guests: 2, experience: 'Any luxury' });
  const experienceMatches = (property) => { if (search.experience === 'Any luxury') return true; const terms = (property.feature + ' ' + property.amenities.join(' ')).toLowerCase(); if (search.experience === 'Old City') return terms.includes('old city') || terms.includes('historic quarter'); return terms.includes(search.experience.toLowerCase()); };
  const filtered = properties.filter((p) => (city === 'All' || p.city === city) && p.guests >= search.guests && experienceMatches(p));
  const onSearch = () => { setCity(search.city); setHasSearched(true); window.setTimeout(() => document.querySelector('#stays')?.scrollIntoView({ behavior: 'smooth' }), 50); };
  const toggleSave = (id) => setSaved((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  useEffect(() => { document.body.style.overflow = booking || listing ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [booking, listing]);
  return <><Header onList={() => setListing(true)} /><main><Hero search={search} setSearch={setSearch} onSearch={onSearch} onList={() => setListing(true)} /><Stays city={city} setCity={setCity} filtered={filtered} saved={saved} onSave={toggleSave} onBook={setBooking} search={search} hasSearched={hasSearched} /><TrustStrip /><OwnerSection onList={() => setListing(true)} /></main><Footer onList={() => setListing(true)} />{booking && <PropertyModal property={booking} search={search} onClose={() => setBooking(null)} />}{listing && <ListModal onClose={() => setListing(false)} />}</>;
}

createRoot(document.getElementById('root')).render(<App />);
