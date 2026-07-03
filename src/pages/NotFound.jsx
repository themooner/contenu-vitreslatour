import { Link } from 'react-router-dom';
import Seo from '../seo.jsx';
import { site } from '../data/site.js';
import { Phone } from '../components/Icons.jsx';

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page introuvable | Innovation M Boisvert"
        description="La page demandée n'existe pas. Retournez à l'accueil d'Innovation M Boisvert, entretien extérieur à Brossard et Longueuil."
        path="/404.html"
      />
      <section className="wrap py-24 text-center sm:py-32">
        <p className="eyebrow">Erreur 404</p>
        <h1 className="font-display text-4xl font-bold tracking-tight text-pin-900 sm:text-5xl">
          Cette page n'existe pas
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-pin-800/80">
          Le lien est peut-être brisé — mais notre équipe, elle, est bien là.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-secondary">
            Retour à l'accueil
          </Link>
          <a href={site.phoneHref} className="btn-primary">
            <Phone className="h-5 w-5" />
            {site.phone}
          </a>
        </div>
      </section>
    </>
  );
}
