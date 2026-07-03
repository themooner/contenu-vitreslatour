import { Link } from 'react-router-dom';
import Seo from '../seo.jsx';
import { site } from '../data/site.js';
import { services } from '../data/services.js';
import { temoignages } from '../data/temoignages.js';
import { projets } from '../data/projets.js';
import ServiceCard from '../components/ServiceCard.jsx';
import CtaSection from '../components/CtaSection.jsx';
import BeforeAfter from '../components/BeforeAfter.jsx';
import { Phone, Check, Star, Shield, Clock, Building, Sparkles, MapPin, ArrowRight } from '../components/Icons.jsx';

const heroPattern = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><path d="M20 60c0-14 4-22 10-28 2 10-1 20-3 25M40 62c3-20 8-30 16-38 1 14-4 28-7 34" stroke="#ffffff" stroke-opacity=".05" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>'
)}")`;

function Hero() {
  return (
    <section className="relative overflow-hidden bg-pin-900" style={{ backgroundImage: heroPattern }}>
      <div className="absolute inset-0 bg-gradient-to-br from-pin-950/60 via-transparent to-pin-800/40" aria-hidden="true" />
      <div className="wrap relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-pin-600 bg-pin-800/60 px-4 py-1.5 text-sm font-medium text-pin-100">
            <MapPin className="h-4 w-4 text-soleil-300" />
            {site.areaMain}
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Votre entretien extérieur,
            <span className="text-soleil-300"> fait comme il faut.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-pin-100 sm:text-xl">
            Tonte, gouttières, haies, lavage à pression et plus : {site.yearsExperience} ans à prendre
            soin des propriétés résidentielles et commerciales de la Rive-Sud, avec le souci du détail.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn-primary text-lg">
              <Phone className="h-5 w-5" />
              {site.phone}
            </a>
            <Link to="/contact/" className="btn-ghost-light text-lg">
              Soumission gratuite
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-pin-100">
            {['Soumission rapide et gratuite', 'Résidentiel et commercial', 'Travail garanti propre'].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-soleil-300" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="rounded-3xl border border-pin-700 bg-pin-800/70 p-6 shadow-2xl backdrop-blur sm:p-8">
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-soleil-300">
              Pourquoi les gens nous rappellent
            </p>
            <ul className="mt-5 space-y-4">
              {[
                { chiffre: `${site.yearsExperience} ans`, texte: "d'expérience sur la Rive-Sud" },
                { chiffre: '8', texte: 'services pour un extérieur clés en main' },
                { chiffre: '100 %', texte: 'des chantiers laissés propres' },
              ].map((s) => (
                <li key={s.texte} className="flex items-center gap-4">
                  <span className="font-display text-3xl font-bold text-white">{s.chiffre}</span>
                  <span className="text-pin-100">{s.texte}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-pin-700 pt-5">
              <div className="flex items-center gap-1 text-soleil-300" aria-label="5 étoiles">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5" />
                ))}
              </div>
              <p className="mt-2 text-sm italic leading-relaxed text-pin-100">
                « {temoignages[0].texte} »
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                {temoignages[0].nom} · {temoignages[0].ville}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pourquoi() {
  const raisons = [
    {
      icone: Shield,
      titre: `${site.yearsExperience} ans d'expérience`,
      texte:
        "Six saisons complètes à entretenir des propriétés de Brossard à Longueuil : on connaît les terrains, les matériaux et les hivers d'ici.",
    },
    {
      icone: Clock,
      titre: 'Fiable, vraiment',
      texte:
        "On répond vite, on arrive à l'heure convenue et on fait ce qu'on a dit qu'on ferait. C'est la base — et c'est plus rare qu'on pense.",
    },
    {
      icone: Building,
      titre: 'Résidentiel et commercial',
      texte:
        "Maison unifamiliale, immeuble à logements ou commerce : même rigueur, avec des forfaits récurrents adaptés aux gestionnaires.",
    },
    {
      icone: Sparkles,
      titre: 'Souci du détail',
      texte:
        'Bordures finies, débris ramassés, surfaces soufflées : le chantier est plus propre à notre départ qu’à notre arrivée.',
    },
  ];
  return (
    <section className="wrap py-16 sm:py-24">
      <div className="max-w-2xl">
        <p className="eyebrow">Pourquoi nous choisir</p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-pin-900 sm:text-4xl">
          Une petite équipe, un grand standard de qualité
        </h2>
        <p className="mt-4 text-lg text-pin-800/80">
          Innovation M Boisvert, c'est un service d'entretien extérieur qui traite votre propriété
          comme la sienne — sans sous-traitance anonyme, sans travail bâclé.
        </p>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {raisons.map((r) => (
          <div key={r.titre} className="rounded-2xl bg-pin-50 p-6">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-pin-700 text-white">
              <r.icone className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-pin-900">{r.titre}</h3>
            <p className="mt-2 text-sm leading-relaxed text-pin-800/80">{r.texte}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        title="Entretien extérieur à Brossard et Longueuil | Innovation M Boisvert"
        description="Entretien extérieur résidentiel et commercial sur la Rive-Sud de Montréal : tonte de gazon, nettoyage de gouttières, haies de cèdre, lavage à pression et plus. 6 ans d'expérience. Soumission gratuite : 438-558-4948."
        path="/"
      />
      <Hero />

      {/* Bandeau de services */}
      <section className="wrap py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="eyebrow">Nos services</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-pin-900 sm:text-4xl">
              Tout votre extérieur, une seule équipe
            </h2>
          </div>
          <Link to="/services/" className="btn-secondary hidden sm:inline-flex">
            Tous les services
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
        <Link to="/services/" className="btn-secondary mt-8 w-full sm:hidden">
          Tous les services
        </Link>
      </section>

      <Pourquoi />

      {/* Aperçu réalisations */}
      <section className="bg-pin-50/60 py-16 sm:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">La preuve en images</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-pin-900 sm:text-4xl">
                Des résultats qu'on voit tout de suite
              </h2>
              <p className="mt-4 text-lg text-pin-800/80">
                Glissez le curseur pour comparer l'avant et l'après de nos travaux.
              </p>
            </div>
            <Link to="/realisations/" className="btn-secondary hidden sm:inline-flex">
              Voir les réalisations
            </Link>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {projets.slice(0, 2).map((p) => (
              <div key={p.titre}>
                <BeforeAfter before={p.before} after={p.after} alt={p.titre} />
                <p className="mt-3 font-display font-semibold text-pin-900">
                  {p.titre} <span className="font-normal text-pin-600">· {p.ville}</span>
                </p>
              </div>
            ))}
          </div>
          <Link to="/realisations/" className="btn-secondary mt-8 w-full sm:hidden">
            Voir les réalisations
          </Link>
        </div>
      </section>

      {/* Preuve sociale */}
      <section className="wrap py-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Ils nous font confiance</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-pin-900 sm:text-4xl">
            Ce que nos clients de la Rive-Sud disent
          </h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {temoignages.map((t) => (
            <figure key={t.nom} className="flex flex-col rounded-2xl border border-pin-100 bg-white p-6 shadow-sm">
              <div className="flex gap-1 text-soleil-500" aria-label="5 étoiles">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-pin-800">
                « {t.texte} »
              </blockquote>
              <figcaption className="mt-4 border-t border-pin-100 pt-4 text-sm">
                <span className="font-display font-bold text-pin-900">{t.nom}</span>
                <span className="text-pin-600"> · {t.ville} — {t.service}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-pin-600">
          Suivez nos travaux sur Instagram{' '}
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-pin-800 underline decoration-soleil-400 decoration-2 underline-offset-2 hover:text-pin-950"
          >
            {site.instagramHandle}
          </a>
        </p>
      </section>

      {/* Contenu SEO local */}
      <section className="border-t border-pin-100 bg-white py-16">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-pin-900">
              Entretien extérieur à Brossard, Longueuil et sur la Rive-Sud
            </h2>
            <p className="mt-4 leading-relaxed text-pin-800/90">
              Innovation M Boisvert offre un service complet d'entretien extérieur aux propriétaires
              et aux entreprises de la Rive-Sud de Montréal. De la tonte de gazon hebdomadaire au
              nettoyage de gouttières saisonnier, en passant par le lavage à pression de votre pavé
              uni et la taille de vos haies de cèdre, une seule équipe s'occupe de tout — avec la
              rigueur d'un travail bien fait.
            </p>
            <p className="mt-4 leading-relaxed text-pin-800/90">
              Nous desservons {site.cities.slice(0, -1).join(', ')} et {site.cities.at(-1)}.
              Votre secteur n'est pas dans la liste ? Appelez-nous : si c'est proche, on se déplace.
            </p>
          </div>
          <div className="rounded-2xl bg-pin-50 p-8">
            <h3 className="font-display text-lg font-bold text-pin-900">Zone desservie</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-pin-800">
              {site.cities.map((c) => (
                <li key={c} className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-soleil-500" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
