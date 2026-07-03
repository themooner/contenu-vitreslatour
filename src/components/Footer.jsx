import { Link } from 'react-router-dom';
import { site } from '../data/site.js';
import { services } from '../data/services.js';
import { Phone, Mail, MapPin, Facebook, Instagram } from './Icons.jsx';

export default function Footer() {
  return (
    <footer className="bg-pin-950 pb-24 pt-14 text-pin-100 md:pb-14">
      <div className="wrap grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-xl font-bold text-white">Innovation M Boisvert</p>
          <p className="mt-3 text-sm leading-relaxed text-pin-200">
            Entretien extérieur résidentiel et commercial depuis {site.yearsExperience} ans.
            Travail soigné, service fiable, résultats visibles.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-pin-800 transition-colors hover:bg-pin-700"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${site.instagramHandle}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-pin-800 transition-colors hover:bg-pin-700"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Services (pied de page)">
          <p className="font-display font-semibold text-white">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}/`} className="text-pin-200 transition-colors hover:text-white">
                  {s.nom}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display font-semibold text-white">Zone desservie</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-pin-200 md:grid-cols-1">
            {site.cities.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display font-semibold text-white">Contact</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-2.5 text-pin-100 hover:text-white">
                <Phone className="h-4 w-4 shrink-0 text-soleil-300" />
                {site.phone}
              </a>
            </li>
            <li>
              <a href={site.emailHref} className="inline-flex items-start gap-2.5 break-all text-pin-100 hover:text-white">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-soleil-300" />
                {site.email}
              </a>
            </li>
            <li className="inline-flex items-start gap-2.5 text-pin-200">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-soleil-300" />
              Rive-Sud de Montréal — {site.areaMain}
            </li>
          </ul>
          <Link to="/contact/" className="btn-primary mt-6 w-full md:w-auto">
            Demander une soumission
          </Link>
        </div>
      </div>

      <div className="wrap mt-12 border-t border-pin-800 pt-6 text-xs text-pin-300">
        <p>
          © {new Date().getFullYear()} {site.name}. Tous droits réservés. Entretien extérieur à{' '}
          {site.areaMain}.
        </p>
      </div>
    </footer>
  );
}
