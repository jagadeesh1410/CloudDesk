import { Link } from 'react-router-dom';
import { Cloud } from 'lucide-react';

export default function NotFoundPage() {
  return <div className="not-found"><span className="brand-mark"><Cloud size={24} /></span><strong>404</strong><h1>Page not found</h1><p>The page you requested does not exist or may have moved.</p><Link className="button primary" to="/">Return home</Link></div>;
}
