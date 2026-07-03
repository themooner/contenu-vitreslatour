import { useState } from 'react';
import Seo from '../seo.jsx';
import { site } from '../data/site.js';
import { services } from '../data/services.js';
import { Phone, Mail, MapPin, Check, Facebook, Instagram } from '../components/Icons.jsx';

const inputCls =
  'w-full rounded-xl border border-pin-200 bg-white px-4 py-3 text-pin-950 placeholder:text-pin-400 focus:border-pin-600 focus:outline-none focus:ring-2 focus:ring-pin-200';

function encode(data) {
  return new URLSearchParams(data).toString();
}

export default function Contact() {
  const [etat, setEtat] = useState('idle'); // idle | envoi | ok | erreur

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    setEtat('envoi');
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setEtat('ok');
      form.reset();
    } catch {
      setEtat('erreur');
    }
  };

  return (
    <>
      <Seo
        title="Soumission gratuite — Entretien extérieur Rive-Sud | Innovation M Boisvert"
        description="Demandez votre soumission gratuite d'entretien extérieur à Brossard, Longueuil et sur la Rive-Sud. Appelez le 438-558-4948 ou remplissez le formulaire — réponse rapide."
        path="/contact/"
      />

      <section className="bg-pin-900 py-14 sm:py-20">
        <div className="wrap max-w-3xl">
          <p className="eyebrow !text-soleil-300">Contact</p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Soumission gratuite, réponse rapide
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-pin-100">
            Le plus simple : appelez-nous. Sinon, remplissez le formulaire et nous vous
            recontactons rapidement avec un prix clair, sans engagement.
          </p>
          <a href={site.phoneHref} className="btn-primary mt-7 text-lg">
            <Phone className="h-5 w-5" />
            {site.phone}
          </a>
        </div>
      </section>

      <section className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_0.75fr]">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-pin-900">
            Demander une soumission en ligne
          </h2>

          {etat === 'ok' ? (
            <div className="mt-6 rounded-2xl bg-pin-50 p-8 text-center">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-pin-700 text-white">
                <Check className="h-7 w-7" />
              </span>
              <p className="mt-4 font-display text-xl font-bold text-pin-900">
                Demande envoyée, merci !
              </p>
              <p className="mt-2 text-pin-800">
                Nous vous recontactons rapidement. Besoin d'une réponse immédiate ?{' '}
                <a href={site.phoneHref} className="font-semibold underline">
                  {site.phone}
                </a>
              </p>
            </div>
          ) : (
            <form
              name="soumission"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={onSubmit}
              className="mt-6 grid gap-5"
            >
              <input type="hidden" name="form-name" value="soumission" />
              <p className="hidden">
                <label>
                  Ne pas remplir : <input name="bot-field" />
                </label>
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="nom" className="mb-1.5 block text-sm font-semibold text-pin-900">
                    Nom complet *
                  </label>
                  <input id="nom" name="nom" required autoComplete="name" className={inputCls} placeholder="Votre nom" />
                </div>
                <div>
                  <label htmlFor="telephone" className="mb-1.5 block text-sm font-semibold text-pin-900">
                    Téléphone *
                  </label>
                  <input
                    id="telephone"
                    name="telephone"
                    type="tel"
                    required
                    autoComplete="tel"
                    className={inputCls}
                    placeholder="438-000-0000"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="courriel" className="mb-1.5 block text-sm font-semibold text-pin-900">
                    Courriel
                  </label>
                  <input
                    id="courriel"
                    name="courriel"
                    type="email"
                    autoComplete="email"
                    className={inputCls}
                    placeholder="vous@exemple.com"
                  />
                </div>
                <div>
                  <label htmlFor="ville" className="mb-1.5 block text-sm font-semibold text-pin-900">
                    Ville *
                  </label>
                  <select id="ville" name="ville" required className={inputCls} defaultValue="">
                    <option value="" disabled>
                      Choisir votre ville
                    </option>
                    {site.cities.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                    <option value="Autre">Autre (précisez dans le message)</option>
                  </select>
                </div>
              </div>

              <fieldset>
                <legend className="mb-2 block text-sm font-semibold text-pin-900">
                  Services souhaités *
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {services.map((s) => (
                    <label
                      key={s.slug}
                      className="flex cursor-pointer items-center gap-3 rounded-xl border border-pin-200 bg-white px-4 py-3 text-sm text-pin-900 transition-colors has-[:checked]:border-pin-600 has-[:checked]:bg-pin-50"
                    >
                      <input
                        type="checkbox"
                        name="services[]"
                        value={s.nom}
                        className="h-4 w-4 accent-pin-700"
                      />
                      {s.nom}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-pin-900">
                  Détails du projet
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  className={inputCls}
                  placeholder="Décrivez brièvement vos besoins (taille du terrain, nombre de fenêtres, etc.)"
                />
              </div>

              {etat === 'erreur' && (
                <p className="rounded-xl bg-soleil-50 px-4 py-3 text-sm font-medium text-soleil-800">
                  Une erreur est survenue lors de l'envoi. Réessayez, ou appelez-nous directement au{' '}
                  <a href={site.phoneHref} className="underline">
                    {site.phone}
                  </a>
                  .
                </p>
              )}

              <button type="submit" disabled={etat === 'envoi'} className="btn-primary disabled:opacity-60">
                {etat === 'envoi' ? 'Envoi en cours…' : 'Envoyer ma demande de soumission'}
              </button>
              <p className="text-xs text-pin-600">
                * Champs requis. Vos coordonnées servent uniquement à vous recontacter pour votre
                soumission.
              </p>
            </form>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-pin-100 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-lg font-bold text-pin-900">Coordonnées</h2>
            <ul className="mt-5 space-y-4 text-pin-800">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-3 font-semibold text-pin-900 hover:text-pin-700">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pin-100 text-pin-700">
                    <Phone className="h-5 w-5" />
                  </span>
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="flex items-center gap-3 break-all hover:text-pin-950">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pin-100 text-pin-700">
                    <Mail className="h-5 w-5" />
                  </span>
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pin-100 text-pin-700">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  Rive-Sud de Montréal
                  <br />
                  <span className="text-sm text-pin-600">{site.areaMain}</span>
                </span>
              </li>
            </ul>
            <div className="mt-6 flex gap-3 border-t border-pin-100 pt-5">
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-pin-100 text-pin-700 transition-colors hover:bg-pin-700 hover:text-white"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${site.instagramHandle}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-pin-100 text-pin-700 transition-colors hover:bg-pin-700 hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-pin-50 p-6 sm:p-8">
            <h2 className="font-display text-lg font-bold text-pin-900">Zone desservie</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-pin-800">
              {site.cities.map((c) => (
                <li key={c} className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-soleil-500" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-pin-700">
              Votre ville n'y figure pas ? Appelez-nous — si c'est proche, on se déplace.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
