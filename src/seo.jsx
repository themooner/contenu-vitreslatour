import { createContext, useContext, useEffect } from 'react';
import { site } from './data/site.js';
import { services } from './data/services.js';

// Pendant le rendu serveur (prérendu), Seo écrit dans cet objet partagé ;
// le script de prérendu sérialise ensuite les balises dans le <head> statique.
// Côté client, Seo met à jour le document lors des navigations SPA.
export const HeadContext = createContext(null);

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${site.url}/#localbusiness`,
    name: site.name,
    description:
      "Entreprise d'entretien extérieur résidentiel et commercial : tonte de gazon, nettoyage de gouttières, taille de haies de cèdre, lavage à pression, nettoyage de vitres, ramassage d'encombrants, paysagement et déblocage de soffites.",
    url: site.url,
    telephone: '+1-438-558-4948',
    email: site.email,
    image: `${site.url}/og-image.svg`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Brossard',
      addressRegion: 'QC',
      addressCountry: 'CA',
    },
    areaServed: site.cities.map((c) => ({ '@type': 'City', name: c })),
    sameAs: [site.facebook, site.instagram],
    knowsLanguage: 'fr-CA',
    foundingDate: String(new Date().getFullYear() - site.yearsExperience),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: "Services d'entretien extérieur",
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.nom,
          url: `${site.url}/services/${s.slug}/`,
          areaServed: site.areaMain,
        },
      })),
    },
  };
}

function apply(head) {
  document.title = head.title;
  const setMeta = (attr, key, value) => {
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };
  setMeta('name', 'description', head.description);
  setMeta('property', 'og:title', head.title);
  setMeta('property', 'og:description', head.description);
  setMeta('property', 'og:url', head.canonical);
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', head.canonical);
}

export default function Seo({ title, description, path, jsonLd = [] }) {
  const ctx = useContext(HeadContext);
  const head = {
    title,
    description,
    canonical: `${site.url}${path}`,
    jsonLd: [localBusinessJsonLd(), ...jsonLd],
  };
  if (ctx) Object.assign(ctx, head);
  useEffect(() => {
    apply(head);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, path]);
  return null;
}
