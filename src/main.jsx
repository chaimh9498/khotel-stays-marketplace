import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, Bath, BedDouble, CalendarDays, Check, ChevronDown, ChevronLeft,
  ChevronRight, CircleUserRound, Heart, House, KeyRound, MapPin, Menu, Minus,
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
    feature: 'Old City view'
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
    feature: 'Sea view'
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

function GuestPicker({ value, onChange }) {
  return (
    <div className="guest-popover">
      <div>
        <strong>Guests</strong>
        <span>Ages 2 and up</span>
      </div>
      <div className="stepper">
        <button onClick={() => onChange(Math.max(1, value - 1))}><Minus size={15} /></button>
        <b>{value}</b>
        <button onClick={() => onChange(Math.min(16, value + 1))}>+</button>
      </div>
    </div>
  );
}

function SearchBar({ search, setSearch, onSubmit }) {
  const [showGuests, setShowGuests] = useState(false);
  return (
    <form className="search-bar" onSubmit={onSubmit}>
      <label className="search-field search-field--where">
        <span>Where</span>
        <select value={search.city} onChange={(e) => setSearch({ ...search, city: e.target.value })}>
          <option value="All">Anywhere in Israel</option>
          <option>Jerusalem</option>
          <option>Tel Aviv</option>
          <option>Safed</option>
          <option>Tiberias</option>
        </select>
        <MapPin size={18} />
      </label>
      <label className="search-field">
        <span>Check in</span>
        <input type="date" value={search.checkIn} onChange={(e) => setSearch({ ...search, checkIn: e.target.value })} />
        <CalendarDays size={18} />
      </label>
      <label className="search-field">
        <span>Check out</span>
        <input type="date" value={search.checkOut} min={search.checkIn} onChange={(e) => setSearch({ ...search, checkOut: e.target.value })} />
        <CalendarDays size={18} />
      </label>
      <div className="search-field search-field--guests">
        <button type="button" onClick={() => setShowGuests(!showGuests)}>
          <span>Who</span>
          <b>{search.guests} guest{search.guests > 1 ? 's' : ''}</b>
          <Users size={18} />
        </button>
        {showGuests && <GuestPicker value={search.guests} onChange={(guests) => setSearch({ ...search, guests })} />}
      </div>
      <button className="search-submit" aria-label="Search stays"><Search size={22} /><span>Search</span></button>
    </form>
  );
}

function Hero({ search, setSearch, onSearch, onList }) {
  return (
    <section className="hero" id="top">
      <div className="hero-shade" />
      <div className="shell hero-content">
        <div className="hero-copy">
          <div className="eyebrow eyebrow--light"><Sparkles size={15} /> Handpicked homes across Israel</div>
          <h1>Stay in Israel.<br /><i>Feel at home.</i></h1>
          <p>Exceptional short-term homes with local care, clear standards and a team that actually answers.</p>
        </div>
        <SearchBar search={search} setSearch={setSearch} onSubmit={onSearch} />
        <div className="hero-owner">
          <span>Own a home in Israel?</span>
          <button onClick={onList}>See what it could earn <ArrowRight size={16} /></button>
        </div>
      </div>
    </section>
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
        <p>{property.type} · {property.guests} guests · {property.beds} beds</p>
        <div className="property-bottom">
          <div><strong>{money(property.price)}</strong> <span>/ night</span></div>
          <button onClick={() => onBook(property)}>View stay</button>
        </div>
      </div>
    </article>
  );
}

function Stays({ city, setCity, filtered, saved, onSave, onBook }) {
  const cities = ['All', 'Jerusalem', 'Tel Aviv', 'Safed', 'Tiberias'];
  return (
    <section className="section shell" id="stays">
      <div className="section-head">
        <div>
          <div className="eyebrow">Explore Israel</div>
          <h2>Find a stay worth remembering.</h2>
        </div>
        <a href="#stays">View all homes <ArrowRight size={17} /></a>
      </div>
      <div className="filter-row">
        <div className="city-tabs">
          {cities.map((item) => <button className={city === item ? 'active' : ''} onClick={() => setCity(item)} key={item}>{item}</button>)}
        </div>
        <button className="filters-button">Filters <ChevronDown size={15} /></button>
      </div>
      {filtered.length ? (
        <div className="property-grid">
          {filtered.map((property) => <PropertyCard key={property.id} property={property} saved={saved.includes(property.id)} onSave={onSave} onBook={onBook} />)}
        </div>
      ) : (
        <div className="empty-state"><Search size={28} /><h3>No matching homes yet</h3><p>Try another city or fewer guests.</p></div>
      )}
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

function BookingModal({ property, onClose }) {
  const [stage, setStage] = useState('form');
  const [dates, setDates] = useState({ checkIn: '', checkOut: '', guests: 2, name: '', email: '' });
  const nights = useMemo(() => {
    if (!dates.checkIn || !dates.checkOut) return 3;
    return Math.max(1, Math.ceil((new Date(dates.checkOut) - new Date(dates.checkIn)) / 86400000));
  }, [dates.checkIn, dates.checkOut]);
  const subtotal = property.price * nights;
  const total = subtotal + 290;
  const submit = (e) => { e.preventDefault(); setStage('success'); };
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="booking-modal">
        <button className="modal-close" onClick={onClose}><X /></button>
        {stage === 'success' ? (
          <div className="success-state"><div className="success-icon"><Check /></div><div className="eyebrow">Request received</div><h2>Your stay is one step closer.</h2><p>We’ll confirm availability for <strong>{property.name}</strong> and send the booking details to {dates.email}.</p><button onClick={onClose}>Done</button></div>
        ) : (
          <>
            <div className="booking-photo"><img src={property.image} alt="" /><span>{property.city}</span></div>
            <div className="booking-body">
              <div className="eyebrow">Reserve your stay</div><h2>{property.name}</h2><p className="booking-meta"><MapPin size={15} /> {property.area}, {property.city} · {property.guests} guests</p>
              <form onSubmit={submit}>
                <div className="form-row"><label>Check in<input required type="date" value={dates.checkIn} onChange={(e) => setDates({ ...dates, checkIn: e.target.value })} /></label><label>Check out<input required type="date" min={dates.checkIn} value={dates.checkOut} onChange={(e) => setDates({ ...dates, checkOut: e.target.value })} /></label></div>
                <label>Guests<select value={dates.guests} onChange={(e) => setDates({ ...dates, guests: e.target.value })}>{[1,2,3,4,5,6,7,8].filter(n => n <= property.guests).map(n => <option key={n}>{n}</option>)}</select></label>
                <div className="form-row"><label>Full name<input required placeholder="Your name" value={dates.name} onChange={(e) => setDates({ ...dates, name: e.target.value })} /></label><label>Email<input required type="email" placeholder="you@email.com" value={dates.email} onChange={(e) => setDates({ ...dates, email: e.target.value })} /></label></div>
                <div className="price-breakdown"><div><span>{money(property.price)} × {nights} nights</span><b>{money(subtotal)}</b></div><div><span>Cleaning & guest care</span><b>₪290</b></div><div className="price-total"><span>Total</span><strong>{money(total)}</strong></div></div>
                <button className="primary-wide" type="submit">Request to book</button><small className="form-note">You won’t be charged yet. Khotel will confirm availability first.</small>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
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
  const [search, setSearch] = useState({ city: 'All', checkIn: '', checkOut: '', guests: 2 });
  const filtered = properties.filter((p) => (city === 'All' || p.city === city) && p.guests >= search.guests);
  const onSearch = (e) => { e.preventDefault(); setCity(search.city); document.querySelector('#stays')?.scrollIntoView({ behavior: 'smooth' }); };
  const toggleSave = (id) => setSaved((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  useEffect(() => { document.body.style.overflow = booking || listing ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [booking, listing]);
  return <>
    <Header onList={() => setListing(true)} />
    <main>
      <Hero search={search} setSearch={setSearch} onSearch={onSearch} onList={() => setListing(true)} />
      <Stays city={city} setCity={setCity} filtered={filtered} saved={saved} onSave={toggleSave} onBook={setBooking} />
      <TrustStrip />
      <OwnerSection onList={() => setListing(true)} />
    </main>
    <Footer onList={() => setListing(true)} />
    {booking && <BookingModal property={booking} onClose={() => setBooking(null)} />}
    {listing && <ListModal onClose={() => setListing(false)} />}
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
