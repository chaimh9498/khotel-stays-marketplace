import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, HeartHandshake, MapPin, ShieldCheck, Sparkles, Users } from 'lucide-react';
import './styles.css';
import { mediaUrl } from './properties';

function StoryLogo({ light = false }) {
  return (
    <a className={`logo ${light ? 'logo--light' : ''}`} href="./" aria-label="Khotel Stays home">
      <img className="logo-art" src={mediaUrl('assets/khotel-logo.png')} alt="" />
      <span>Khotel <em>Stays</em></span>
    </a>
  );
}

function StoryHeader() {
  return (
    <header className="story-header">
      <div className="shell story-header-inner">
        <StoryLogo light />
        <nav className="story-nav" aria-label="Main navigation">
          <a href="./#stays">Find a stay</a>
          <a className="active" href="why-khotel.html">Why Khotel</a>
          <a href="./#owners">For owners</a>
        </nav>
        <a className="story-header-cta" href="./#stays">Explore the collection</a>
      </div>
    </header>
  );
}

const standards = [
  [ShieldCheck, 'Selected, not simply listed', 'Every residence is considered for its setting, design, condition, comfort and ability to deliver a genuinely exceptional stay.'],
  [Sparkles, 'Prepared to a clear standard', 'The details that shape a stay—cleanliness, linens, arrival information and presentation—are treated as essentials, not extras.'],
  [Users, 'Supported by real people', 'When a guest needs help, the answer should not be an automated loop. Khotel is built around responsive, local human support.'],
  [HeartHandshake, 'Hospitality with discretion', 'Warm service does not need to be intrusive. The goal is quiet confidence: help when you want it and privacy when you do not.']
];

const journey = [
  ['01', 'Discover', 'Tell us where, when and how you want to stay. The collection is narrowed to homes that genuinely fit the trip.'],
  ['02', 'Review', 'See the residence clearly—its setting, capacity, signature features and the details that matter before making a decision.'],
  ['03', 'Confirm', 'Request the home through WhatsApp or email. A concierge confirms availability, dates and the final rate with you.'],
  ['04', 'Arrive', 'Receive clear arrival information and a stay-ready home, with local support available throughout your visit.']
];

function StoryFooter() {
  return (
    <footer className="story-footer">
      <div className="shell footer-grid">
        <div><StoryLogo light /><p>Exceptional short-term homes across Israel, selected and supported with hotel-level care.</p></div>
        <div><h4>Guests</h4><a href="./#stays">Browse stays</a><a href="why-khotel.html">Why Khotel</a><a href="./#footer">Guest support</a></div>
        <div><h4>Owners</h4><a href="./#owners">List your property</a><a href="./#owners">Income estimate</a><a href="./#footer">Owner support</a></div>
        <div><h4>Destinations</h4><a href="homes/miron/villas/">Miron villas</a><a href="./#stays">Jerusalem</a><a href="./#stays">Tel Aviv</a><a href="./#stays">Safed & Tiberias</a></div>
      </div>
      <div className="shell footer-bottom"><span>© 2026 Khotel Stays</span><span>Privacy · Terms · Accessibility</span></div>
    </footer>
  );
}

function WhyKhotel() {
  return (
    <>
      <StoryHeader />
      <main>
        <section className="story-hero" style={{ backgroundImage: `url(${mediaUrl('assets/khotel-hero.jpg')})` }}>
          <div className="shell story-hero-content">
            <div className="story-kicker"><Sparkles size={15} /> Why Khotel</div>
            <h1>Luxury should feel effortless.<br /><i>Not uncertain.</i></h1>
            <p>The most memorable stays are not created by a beautiful address alone. They come from the confidence that every important detail has been considered before you arrive.</p>
          </div>
        </section>

        <div className="shell story-meta">
          <span>The Khotel Standard</span>
          <div><span>8 minute read</span><span>Hospitality · Israel</span></div>
        </div>

        <article className="story-article">
          <p className="story-lead">Khotel Stays exists for travellers who want the privacy and character of an exceptional home without giving up the clarity, preparation and support expected from a great hotel.</p>

          <h2>A better home is only the beginning.</h2>
          <p>Short-term rentals offer something hotels rarely can: a real kitchen, room for family, private outdoor space and the feeling of belonging to a neighbourhood. Yet the category has also taught travellers to expect uncertainty. Photographs can flatter. Instructions can be vague. Support can disappear at precisely the wrong moment.</p>
          <p>Khotel was created to close that gap. We bring together distinctive private residences and a more considered standard of hospitality, so guests can choose a home for its personality and still arrive with confidence.</p>

          <figure className="story-feature-image">
            <img src={mediaUrl('assets/property-2.jpg')} alt="Luxury residence overlooking the Mediterranean in Israel" />
            <figcaption>Distinctive homes, presented clearly and prepared with care.</figcaption>
          </figure>

          <h2>What makes a stay Khotel?</h2>
          <p>Luxury is not a checklist of expensive objects. It is the removal of friction. It is knowing that the home suits the people travelling with you, that the setting is accurately represented and that somebody capable will answer if plans change.</p>
          <div className="standard-grid">
            {standards.map(([Icon, title, text]) => (
              <section className="standard-card" key={title}>
                <Icon size={27} />
                <h3>{title}</h3>
                <p>{text}</p>
              </section>
            ))}
          </div>

          <blockquote className="story-quote">
            <p>“The real measure of luxury is not how impressive a home looks. It is how naturally the entire stay works.”</p>
            <cite>The Khotel philosophy</cite>
          </blockquote>

          <h2>Chosen with the guest in mind.</h2>
          <p>We look beyond the headline features. A dramatic view matters, but so do circulation, privacy, sleeping arrangements, natural light and whether the dining space works for the number of guests advertised. A pool may be beautiful, but families also need practical spaces and clear expectations.</p>
          <p>That is why each Khotel residence is presented through the experience it can genuinely deliver. A Jerusalem terrace is considered for the way it frames the Old City. A Tel Aviv penthouse must make coastal living feel immediate. A Galilee villa should give a family space to gather without losing places to retreat.</p>

          <h2>From search to arrival.</h2>
          <p>The booking journey should be as considered as the residence itself. Khotel keeps the process personal, clear and direct.</p>
          <div className="journey-list">
            {journey.map(([number, title, text]) => (
              <section className="journey-step" key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </section>
            ))}
          </div>

          <h2>Local knowledge changes a trip.</h2>
          <p>Israel rewards travellers who understand its rhythm. Friday afternoons feel different from weekday mornings. Jerusalem, Tel Aviv, Safed and the Kinneret each demand a different kind of planning. The right neighbourhood may matter more than distance on a map, and the right home can completely change how a family experiences the country.</p>
          <p>Our role is not simply to provide keys. It is to help guests choose intelligently, arrive smoothly and feel supported without turning a private stay into a scripted hotel experience.</p>

          <h2>Frequently asked questions</h2>
          <div className="story-faq">
            <details><summary>Are all Khotel homes luxury properties?</summary><p>The collection focuses on exceptional residences. Luxury may come from architecture, setting, privacy, service or a rare location—not only from size or price.</p></details>
            <details><summary>How is Khotel different from an open rental marketplace?</summary><p>Open marketplaces prioritise volume. Khotel is designed around a curated collection, clearer property review and direct human confirmation before the stay.</p></details>
            <details><summary>Can I book through WhatsApp or email?</summary><p>Yes. After reviewing a home, guests can send a prepared request through WhatsApp or email. A concierge then confirms availability and the final rate.</p></details>
            <details><summary>Does Khotel support families and Shabbat-observant guests?</summary><p>Many homes are suitable for families and some include Shabbat-friendly features. Each residence displays its relevant amenities so guests can choose with confidence.</p></details>
            <details><summary>Can owners apply to join the collection?</summary><p>Yes. Owners can submit their property for review. Khotel considers its location, design, condition, guest experience and fit with the wider collection.</p></details>
          </div>
        </article>

        <section className="story-cta">
          <div className="shell story-cta-inner">
            <div><div className="story-kicker"><MapPin size={15} /> The Khotel collection</div><h2>Find a home worthy of the journey.</h2></div>
            <a href="./#stays">Explore stays <ArrowRight size={18} /></a>
          </div>
        </section>
      </main>
      <StoryFooter />
    </>
  );
}

createRoot(document.getElementById('root')).render(<WhyKhotel />);
