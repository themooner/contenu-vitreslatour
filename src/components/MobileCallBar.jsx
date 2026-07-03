import { Link } from 'react-router-dom';
import { site } from '../data/site.js';
import { Phone } from './Icons.jsx';

// Barre fixe en bas d'écran sur mobile : appel direct + soumission.
export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-pin-100 bg-white/95 p-2.5 backdrop-blur md:hidden">
      <a href={site.phoneHref} className="btn-primary !py-3 text-[0.95rem]">
        <Phone className="h-4 w-4" />
        Appeler
      </a>
      <Link to="/contact/" className="btn-secondary !py-3 text-[0.95rem]">
        Soumission
      </Link>
    </div>
  );
}
