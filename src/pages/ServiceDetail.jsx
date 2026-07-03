import { Link, useParams } from 'react-router-dom';
import Seo from '../seo.jsx';
import { site } from '../data/site.js';
import { services, getService } from '../data/services.js';
import CtaSection from '../components/CtaSection.jsx';
import NotFound from './NotFound.jsx';
import { serviceIcons, Check, Phone, MapPin, ArrowRight } from '../components/Icons.jsx';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFound />;

  const Icon = serviceIcons[service.slug];
  const autres = services.filter((s) => s.slug !== slug).slice(0, 4);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.nom,
    description: service.seoDesc,
    url: `${site.url}/services/${service.slug}/`,
    areaServed: site.cities.map((c) => ({ '@type': 'City', name: c })),
    provider: { '@id': `${site.url}/#localbusiness` },
  };

  return (
    <>
      <Seo
        title={service.seoTitle}
        description={service.seoDesc}
        path={`/services/${service.slug}/`}
        jsonLd={[jsonLd]}
      />

      <section className="bg-pin-900 py-14 sm:py-20">
        <div className="wrap max-w-3xl">
          <nav aria-label="Fil d'Ariane" className="mb-5 text-sm text-pin-200">
            <Link to="/services/" className="hover:text-white">
              Services
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-white">{service.nom}</span>
          </nav>
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-pin-800 text-soleil-300">
            <Icon className="h-7 w-7" />
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {service.nom}
            <span className="mt-2 block text-xl font-semibold text-pin-200 sm:text-2xl">
              à {site.areaMain}
            </span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-pin-100">{service.intro}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn-primary">
              <Phone className="h-5 w-5" />
              Appeler : {site.phone}
            </a>
            <Link to="/contact/" className="btn-ghost-light">
              Soumission gratuite
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-pin-900 sm:text-3xl">
            Ce que vous y gagnez
          </h2>
          <p className="mt-4 text-lg font-medium leading-relaxed text-pin-900">{service.benefice}</p>
          {service.details.map((p) => (
            <p key={p.slice(0, 40)} className="mt-4 leading-relaxed text-pin-800/90">
              {p}
            </p>
          ))}

          <div className="mt-8 rounded-2xl bg-pin-50 p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-pin-900">Inclus dans le service</h3>
            <ul className="mt-4 space-y-3">
              {service.points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 leading-relaxed text-pin-900">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-pin-600" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-pin-100 bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-pin-900">Zone desservie</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-pin-800">
              {site.cities.map((c) => (
                <li key={c} className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-soleil-500" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-pin-100 bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-pin-900">Services complémentaires</h2>
            <ul className="mt-4 space-y-2.5">
              {autres.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}/`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-pin-800 hover:text-pin-950"
                  >
                    <ArrowRight className="h-4 w-4 text-soleil-500" />
                    {s.nom}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-pin-800 p-6 text-center">
            <p className="font-display text-lg font-bold text-white">Une question ? Un prix ?</p>
            <p className="mt-2 text-sm text-pin-100">Réponse rapide, soumission gratuite.</p>
            <a href={site.phoneHref} className="btn-primary mt-4 w-full">
              <Phone className="h-5 w-5" />
              {site.phone}
            </a>
          </div>
        </aside>
      </section>

      <CtaSection titre={`Obtenez votre prix pour : ${service.nom.toLowerCase()}`} />
    </>
  );
}
