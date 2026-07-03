import { Link } from 'react-router-dom';
import { serviceIcons, ArrowRight } from './Icons.jsx';

export default function ServiceCard({ service }) {
  const Icon = serviceIcons[service.slug];
  return (
    <Link
      to={`/services/${service.slug}/`}
      className="group flex flex-col rounded-2xl border border-pin-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-pin-300 hover:shadow-lg"
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-pin-100 text-pin-700 transition-colors group-hover:bg-pin-700 group-hover:text-white">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-4 font-display text-lg font-bold text-pin-900">{service.nom}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-pin-800/80">{service.courte}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-soleil-600">
        En savoir plus
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
