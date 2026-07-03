import { Link } from 'react-router-dom';
import { site } from '../data/site.js';
import { Phone } from './Icons.jsx';

// Bandeau d'appel à l'action réutilisé au bas de chaque page.
export default function CtaSection({
  titre = 'Prêt à redonner de l’éclat à votre propriété ?',
  texte = 'Appelez-nous ou demandez votre soumission gratuite — réponse rapide, sans engagement.',
}) {
  return (
    <section className="bg-pin-800">
      <div className="wrap py-16 text-center sm:py-20">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {titre}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-pin-100">{texte}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={site.phoneHref} className="btn-primary w-full sm:w-auto">
            <Phone className="h-5 w-5" />
            {site.phone}
          </a>
          <Link to="/contact/" className="btn-ghost-light w-full sm:w-auto">
            Soumission gratuite en ligne
          </Link>
        </div>
        <p className="mt-6 text-sm text-pin-200">
          {site.areaMain} · Résidentiel et commercial
        </p>
      </div>
    </section>
  );
}
