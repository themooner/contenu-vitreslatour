// Galerie de réalisations. Les images ci-dessous sont des visuels temporaires
// générés en SVG : remplacer `before`/`after` par les vraies photos des travaux
// (déposer les fichiers dans /public/photos/ puis pointer p. ex.
// before: '/photos/pave-brossard-avant.jpg').

function scene({ sky, ground, groundClean, dirty }) {
  const blobs = dirty
    ? `<ellipse cx="120" cy="330" rx="90" ry="26" fill="#3f3a2e" opacity=".45"/>
       <ellipse cx="330" cy="360" rx="120" ry="30" fill="#4a4436" opacity=".5"/>
       <ellipse cx="520" cy="320" rx="80" ry="22" fill="#3f3a2e" opacity=".4"/>
       <ellipse cx="240" cy="400" rx="140" ry="28" fill="#57503f" opacity=".45"/>
       <ellipse cx="470" cy="415" rx="100" ry="24" fill="#4a4436" opacity=".4"/>`
    : `<ellipse cx="300" cy="340" rx="200" ry="10" fill="#ffffff" opacity=".18"/>
       <ellipse cx="380" cy="400" rx="160" ry="8" fill="#ffffff" opacity=".12"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
    <rect width="600" height="450" fill="${sky}"/>
    <rect y="260" width="600" height="190" fill="${dirty ? ground : groundClean}"/>
    ${blobs}
    ${dirty ? '<rect width="600" height="450" fill="#2b2620" opacity=".22"/>' : ''}
    <text x="${dirty ? 150 : 450}" y="150" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#ffffff" opacity=".8">${
      dirty ? 'Photo avant à venir' : 'Photo après à venir'
    }</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const paire = (sky, ground, groundClean) => ({
  before: scene({ sky, ground, groundClean, dirty: true }),
  after: scene({ sky, ground, groundClean, dirty: false }),
});

export const projets = [
  {
    titre: 'Lavage à pression de pavé uni',
    ville: 'Brossard',
    service: 'Lavage à pression',
    desc: "Entrée en pavé uni couverte de mousse et de saleté incrustée, redevenue comme neuve en une visite.",
    ...paire('#699c72', '#6b6456', '#b7aa96'),
  },
  {
    titre: 'Nettoyage de gouttières complet',
    ville: 'Longueuil',
    service: 'Nettoyage de gouttières',
    desc: 'Gouttières pleines de feuilles depuis deux saisons : débris retirés, descentes rincées et testées.',
    ...paire('#487f53', '#5a5548', '#9aa3ad'),
  },
  {
    titre: 'Taille de haie de cèdre',
    ville: 'Saint-Hubert',
    service: 'Coupe de haies de cèdre',
    desc: 'Haie déformée et dégarnie retaillée au cordeau : lignes droites et profil uniforme retrouvés.',
    ...paire('#356540', '#4e5a3d', '#6f9c5c'),
  },
  {
    titre: 'Vitres de commerce, entrée et vitrine',
    ville: 'Saint-Lambert',
    service: 'Nettoyage de vitres',
    desc: 'Vitrine commerciale lavée intérieur et extérieur, cadres et rebords compris, fini sans traces.',
    ...paire('#5b8aa6', '#67707a', '#aecbdd'),
  },
  {
    titre: 'Remise en état de pelouse et bordures',
    ville: 'La Prairie',
    service: 'Tonte de gazon',
    desc: 'Terrain négligé repris en main : tonte, bordures nettes et surfaces soufflées à chaque passage.',
    ...paire('#699c72', '#7a7a4e', '#57944f'),
  },
  {
    titre: 'Lavage de revêtement extérieur',
    ville: 'Candiac',
    service: 'Lavage à pression',
    desc: 'Revêtement de vinyle verdi par les algues, nettoyé à pression douce avec savon adapté.',
    ...paire('#487f53', '#7d8272', '#d9ded4'),
  },
];
