import {Link} from 'react-router-dom';
export default function NotFound(){return <div className="max-w-3xl mx-auto px-5 pt-40 text-center"><h1 className="font-serif text-6xl">Page not found</h1><p className="mt-4 text-char/70">That page or album doesn’t exist.</p><Link to="/portfolio" className="btn btn-solid mt-8">Browse the portfolio</Link></div>}
