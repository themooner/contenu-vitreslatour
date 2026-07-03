import { Link } from 'react-router-dom';
import Seo from '../seo.jsx';
import { site } from '../data/site.js';
import { services } from '../data/services.js';
import CtaSection from '../components/CtaSection.jsx';
import { serviceIcons, ArrowRight, Check, Phone } from '../components/Icons.jsx';

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Services d'entretien extérieur Rive-Sud | Innovation M Boisvert"
        description="8 services d'entretien extérieur à Brossard, Longueuil et sur la Rive-Sud : tonte de gazon, gouttières, haies de cèdre, lavage à pression, vitres, encombrants, paysagement, soffites. Soumission : 438-558-4948."
        path="/services/"
      />

      <section className="bg-pin-900 py-14 sm:py-20">
        <div className="wrap max-w-3xl">
          <p className="eyebrow !text-soleil-300">Nos services</p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Un extérieur impeccable, du gazon jusqu'au toit
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-pin-100">
            Huit services complémentaires pour les résidences et les commerces de {site.areaMain}.
            Combinez-en plusieurs et simplifiez-vous la saison — une seule équipe, une seule facture.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn-primary">
              <Phone className="h-5 w-5" />
              {site.phone}
            </a>
            <Link to="/contact/" className="btn-ghost-light">
              Soumission gratuite
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap py-14 sm:py-20">
        <div className="grid gap-8 lg:gap-10">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.slug];
            return (
              <article
                key={s.slug}
                className={`grid items-center gap-8 rounded-3xl border border-pin-100 bg-white p-7 shadow-sm sm:p-10 lg:grid-cols-2 ${
                  i % 2 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div>
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-pin-100 text-pin-700">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-pin-900 sm:text-3xl">
                    {s.nom}
                  </h2>
                  <p className="mt-3 leading-relaxed text-pin-800/90">{s.intro}</p>
                  <p className="mt-3 font-medium leading-relaxed text-pin-900">
                    <span className="text-soleil-600">Votre bénéfice : </span>
                    {s.benefice}
                  </p>
                  <Link
                    to={`/services/${s.slug}/`}
                    className="mt-5 inline-flex items-center gap-2 font-display font-semibold text-pin-800 underline decoration-soleil-400 decoration-2 underline-offset-4 hover:text-pin-950"
                  >
                    Tout savoir sur ce service
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <ul className="space-y-3 rounded-2xl bg-pin-50 p-6 sm:p-8">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-sm leading-relaxed text-pin-900 sm:text-base">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-pin-600" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <CtaSection
        titre="Besoin de plus d'un service ?"
        texte="Combinez tonte, gouttières, haies ou lavage à pression et obtenez un forfait avantageux pour la saison."
      />
    </>
  );
}
