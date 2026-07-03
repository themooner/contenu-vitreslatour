import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { site } from '../data/site.js';
import { Phone, Menu, X } from './Icons.jsx';

const nav = [
  { to: '/', label: 'Accueil' },
  { to: '/services/', label: 'Services' },
  { to: '/realisations/', label: 'Réalisations' },
  { to: '/contact/', label: 'Contact' },
];

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Innovation M Boisvert — accueil">
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="10" className="fill-pin-700" />
        <path
          d="M8 30c1-6 2-9 4-12 1 4 0 8-.5 10M14 30c1.5-9 3-13 6-17 .8 6-.7 12-1.5 15M22 30c1-6 2.5-9.5 5.5-12.5.3 5-1.5 9.5-2.5 11.5M29 30c.8-4 2-6.5 4-8.5-.7 3.5-1.7 6-2.2 8"
          className="stroke-pin-100"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M6 31.5h28" className="stroke-soleil-400" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className="font-display leading-tight">
        <span className="block text-lg font-bold tracking-tight text-pin-900">Innovation</span>
        <span className="-mt-1 block text-sm font-semibold text-pin-600">M Boisvert</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-pin-100 bg-creme/90 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 font-display text-[0.95rem] font-medium transition-colors ${
                  isActive ? 'bg-pin-100 text-pin-900' : 'text-pin-800 hover:bg-pin-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 rounded-full border-2 border-pin-700 px-4 py-2 font-display font-semibold text-pin-800 transition-colors hover:bg-pin-700 hover:text-white sm:inline-flex"
          >
            <Phone className="h-4 w-4" />
            {site.phone}
          </a>
          <Link
            to="/contact/"
            className="hidden rounded-full bg-soleil-500 px-4 py-2 font-display font-semibold text-white shadow-md shadow-soleil-500/25 transition-colors hover:bg-soleil-600 lg:inline-flex"
          >
            Soumission gratuite
          </Link>
          <a
            href={site.phoneHref}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-soleil-500 text-white sm:hidden"
            aria-label={`Appeler ${site.phone}`}
          >
            <Phone className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-pin-900 hover:bg-pin-100 md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="border-t border-pin-100 bg-creme px-5 pb-6 pt-3 md:hidden"
        >
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 font-display text-lg font-medium ${
                  isActive ? 'bg-pin-100 text-pin-900' : 'text-pin-800'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact/"
            onClick={() => setOpen(false)}
            className="btn-primary mt-4 w-full"
          >
            Soumission gratuite
          </Link>
        </nav>
      )}
    </header>
  );
}
