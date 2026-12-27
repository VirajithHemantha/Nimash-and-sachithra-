import { useEffect, useRef, useState } from 'react';
import { CalendarPlus, MapPin, ArrowUp, ArrowLeft, ArrowRight, Heart, Plus } from 'lucide-react';
import { events } from './Timeline';
import { Rsvp } from './Rsvp';
import { Wishes } from './Wishes';
import { coupleNames, mapEmbedUrl, mapLinkUrl, venueFull, wedding } from '../wedding';
import './WeddingDetails.css';
import { LoveStory } from './LoveStory';
import { inView, MotionConfig } from 'motion/react';
import './WeddingMotion.css';

const start = Date.parse('2027-01-22T09:00:00+05:30');
const calendar = [
  'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Invitemint//Wedding//EN',
  'BEGIN:VEVENT', 'UID:nimash-sachithra-20270122@invitemint',
  'DTSTAMP:20261216T000000Z', 'DTSTART:20270122T033000Z', 'DTEND:20270122T103000Z',
  `SUMMARY:${coupleNames}’s Wedding`, `LOCATION:${wedding.venueName}\\, ${wedding.venueTown}\\, Sri Lanka`,
  'DESCRIPTION:Poruwa ceremony at 9:50 AM Sri Lanka time.',
  'END:VEVENT', 'END:VCALENDAR', ''
].join('\r\n');

function WeddingClock() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const seconds = Math.floor(Math.abs(start - now) / 1000);
  const units = [
    Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60
  ];
  return (
    <section className="dial-section">
      <div className="clock-sky" aria-hidden="true">
        {Array.from({length: 40}, (_, i) => (
          <i key={i} style={{
            left: ((i * 37) % 47 + (i % 2 ? 53 : 0)) + '%',
            top: (5 + (i * 53) % 90) + '%',
            animationDelay: -(i % 9) * .6 + 's'
          }} />
        ))}
      </div>
      <h2>{now < start ? 'Wedding Countdown' : 'Since Our Wedding'}</h2>
      <div className="orrery">
        <svg viewBox="-160 -160 320 320" fill="none" stroke="currentColor" aria-hidden="true">
          <defs>
            <linearGradient id="clockGold" x2="1" y2="1">
              <stop stopColor="#885416" />
              <stop offset=".5" stopColor="#dba34c" />
              <stop offset="1" stopColor="#90581d" />
            </linearGradient>
            <path id="compassStar" d="M0 -13 Q1 -1 8 0 Q1 1 0 13 Q-1 1 -8 0 Q-1 -1 0 -13Z" fill="currentColor" stroke="none" />
          </defs>
          <circle r="143" strokeOpacity=".45" />
          <circle r="133" pathLength="120" strokeDasharray=".12 .88" strokeWidth="5" />
          <circle r="122" stroke="url(#clockGold)" strokeWidth="1.5" />
          <circle r="116" strokeOpacity=".4" />
          {Array.from({length:12}, (_, i) => (
            <g key={i} transform={'rotate(' + i*30 + ') translate(0 -143)'}>
              {i%3 === 0 ? <use href="#compassStar" /> : <path d="M0 -5 L3 0 0 5 -3 0Z" fill="currentColor" />}
            </g>
          ))}
          <g transform={'rotate(' + units[3]*6 + ')'}>
            <circle cy="-122" r="10" fill="#c0852e" opacity=".18" stroke="none" />
            <circle cy="-122" r="4" fill="#8b2835" />
          </g>
          <g transform="translate(0 -77)" stroke="url(#clockGold)" strokeWidth="2">
            <circle cx="-9" r="14" /><circle cx="9" r="14" />
            <path d="M-15 -14 L-9 -21 -3 -14 -9 -9Z" fill="#fff4d8" />
          </g>
          <use href="#compassStar" transform="translate(0 86) scale(.65)" />
          <path d="M-55 86h40m30 0h40" strokeWidth=".7" />
        </svg>
        <div className="day-count">
          <span className={units[0] > 999 ? 'long-count' : ''}>{units[0]}</span>
          <span>{units[0] === 1 ? 'Day' : 'Days'}</span>
        </div>
      </div>
      <div className="dials">
        {['Hours', 'Minutes', 'Seconds'].map((label, i) => (
          <div key={label} className="dial">
            <span><b key={units[i+1]} className="clock-number">{String(units[i+1]).padStart(2, '0')}</b></span>
            <span className="dial-label">{label}</span>
          </div>
        ))}
      </div>
      <time dateTime="2027-01-22">22 January 2027</time>
    </section>
  );
}


function Album() {
  const [page, setPage] = useState(0);
  const portraits = [
    { pose: 'seaside', src: '/1.webp', caption: 'Seaside laughter', alt: 'laughing together under a white pergola by the sea' },
    { pose: 'walk', src: '/b.webp', caption: 'Side by side', alt: 'smiling at each other on a forest path' },
    { pose: 'veil', src: '/c.webp', caption: 'Beneath the veil', alt: 'sharing a quiet moment beneath a red veil' },
  ];
  const turn = (step: number) => setPage(p => (p + step + portraits.length) % portraits.length);
  return (
    <section className="album">
      <div>
        <small>{coupleNames}</small>
        <h2>Our Moments</h2>
        <div className="album-controls">
          <button aria-label="Previous portrait" onClick={() => turn(-1)}><ArrowLeft /></button>
          <span aria-live="polite">{String(page + 1).padStart(2, '0')} / {String(portraits.length).padStart(2, '0')}</span>
          <button aria-label="Next portrait" onClick={() => turn(1)}><ArrowRight /></button>
        </div>
      </div>
      <button className="prints" aria-label="Turn to next portrait" onClick={() => turn(1)}>
        {portraits.map(({pose, src, caption, alt}, i) => (
          <span key={pose} aria-hidden={i !== page}>
            <img loading="lazy" src={src} alt={`${wedding.groomName} and ${wedding.brideName} ` + alt} />
            {caption}
          </span>
        ))}
      </button>
    </section>
  );
}

export function WeddingDetails() {
  const [showMap, setShowMap] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const pieces = root.current!.querySelectorAll<HTMLElement>(
      ':scope > section, .programme li, .reply, footer'
    );
    return inView(pieces, element => {
      element.classList.add('arrived');
    }, { margin: '0px 0px -8% 0px' });
  }, []);
  return (
    <div className="wedding-details" ref={root}>
      <WeddingClock />
      <section className="venue">
        <div className="arch-map">
          {showMap ? (
            <iframe title={venueFull}
              src={mapEmbedUrl} />
          ) : (
            <button className="map-cover" onClick={() => setShowMap(true)}>
              <img src="/hotel.jpeg" alt="Front entrance and fountain of Lavenro Garden Hotel" loading="lazy" width="900" height="418" />
              <span><MapPin size={16} /> Explore the map</span>
            </button>
          )}
        </div>
        <div>
          <small>Where we gather</small>
          <h2>Location</h2>
          <p className="text-3xl font-semibold">{wedding.venueName}</p>
          <p>{wedding.venueTown}, Sri Lanka</p>
          {showMap && <button className="block mx-auto mt-3 underline text-base" onClick={() => setShowMap(false)}>Close map</button>}
          <a className="wedding-link" href={mapLinkUrl} target="_blank" rel="noreferrer">
            <MapPin size={17} /> View in Google Maps
          </a>
        </div>
      </section>
      <section className="date-sheet">
        <div>
          <h2>Save the Date</h2>
          <time className="block text-2xl font-semibold" dateTime="2027-01-22">Friday, 22 January 2027</time>
          <p>9:00 AM – 4:00 PM · Sri Lanka time</p>
          <a className="wedding-link" download="Nimash-Sachithra.ics" href={'data:text/calendar;charset=utf-8,' + encodeURIComponent(calendar)}>
            <CalendarPlus size={17} /> Add to Calendar
          </a>
        </div>
        <div className="month" aria-hidden="true">
          <small>January · 2027</small>
          <div className="grid grid-cols-7">
            {Array.from('SMTWTFS', (day,i) => <b key={i}>{day}</b>)}
            {Array.from({length:31}, (_,i) => (
              <span key={i} className={i === 0 ? 'col-start-6' : undefined}>{i === 21 && <Heart strokeWidth={1.3} />}{i+1}</span>
            ))}
          </div>
        </div>
      </section>
      <LoveStory />
      <section className="programme">
        <small>22 January · Kosgama</small>
        <h2>Wedding Timeline</h2>
        <ol>
          {events.map(({time, title, icon: Icon, desc}) => (
            <li key={time}>
              <details>
                <summary>
                  <time>{time}</time>
                  <i><Icon size={20} strokeWidth={1.5} /></i>
                  <span>{title} <Plus size={15} /></span>
                </summary>
                <p>{desc}</p>
              </details>
            </li>
          ))}
        </ol>
      </section>
      <Album />
      <MotionConfig reducedMotion="user"><Rsvp /></MotionConfig>
      <Wishes />
      <footer className="lamp-footer">
        <div className="lamp-stars" aria-hidden="true">
          {Array.from({length: 28}, (_, i) => <i key={i} style={{left: `${(i * 37) % 100}%`, top: `${(i * 53) % 70}%`, animationDelay: `${(i % 7) * .6}s`}} />)}
        </div>
        <p className="lamp-blessing">Two hearts, one path,<br />forever begins here</p>
        <h2>{wedding.groomName} <em>&amp;</em> {wedding.brideName}</h2>
        <small>22 · 01 · 2027 · {venueFull}</small>
        <img className="lamp-hotel" src="/venue-garden.svg" alt="" aria-hidden="true" />
        <button aria-label="Back to the invitation" onClick={() => window.scrollTo({top:0, behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})}><ArrowUp size={18} /></button>
        <p className="lamp-credit"><em>Royal Kandyan</em> · crafted with love by <a href="https://wa.me/94707819074" target="_blank" rel="noreferrer">invitemint</a></p>
      </footer>
    </div>
  );
}
