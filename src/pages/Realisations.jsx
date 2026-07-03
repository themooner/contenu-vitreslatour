import Seo from '../seo.jsx';
import { site } from '../data/site.js';
import { projets } from '../data/projets.js';
import BeforeAfter from '../components/BeforeAfter.jsx';
import CtaSection from '../components/CtaSection.jsx';

export default function Realisations() {
  return (
    <>
      <Seo
        title="Réalisations avant/après sur la Rive-Sud | Innovation M Boisvert"
        description="Photos avant/après de nos travaux d'entretien extérieur à Brossard, Longueuil et sur la Rive-Sud : lavage à pression, gouttières, haies de cèdre, vitres et pelouses."
        path="/realisations/"
      />

      <section className="bg-pin-900 py-14 sm:py-20">
        <div className="wrap max-w-3xl">
          <p className="eyebrow !text-soleil-300">Réalisations</p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            L'avant/après parle de lui-même
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-pin-100">
            Un aperçu de nos travaux à {site.areaMain}. Glissez le curseur sur chaque photo pour
            comparer l'état avant et après notre passage.
          </p>
        </div>
      </section>

      <section className="wrap py-14 sm:py-20">
        <div className="grid gap-10 md:grid-cols-2">
          {projets.map((p) => (
            <article key={p.titre}>
              <BeforeAfter before={p.before} after={p.after} alt={p.titre} />
              <div className="mt-4">
                <p className="font-display text-xs font-semibold uppercase tracking-widest text-soleil-600">
                  {p.service} · {p.ville}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-pin-900">{p.titre}</h2>
                <p className="mt-2 text-sm leading-relaxed text-pin-800/80">{p.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-12 rounded-2xl bg-pin-50 p-6 text-center text-pin-800">
          Encore plus de photos de travaux sur notre Instagram{' '}
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-pin-900 underline decoration-soleil-400 decoration-2 underline-offset-2"
          >
            {site.instagramHandle}
          </a>{' '}
          et notre page Facebook.
        </p>
      </section>

      <CtaSection titre="Votre propriété mérite son avant/après" />
    </>
  );
}
