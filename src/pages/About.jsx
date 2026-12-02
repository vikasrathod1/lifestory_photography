import {Link} from 'react-router-dom';import {albums,websiteSettings as w} from '../data/portfolioData.js';import {AlbumCard} from '../components/Cards.jsx';
export default function About(){return <div className="max-w-7xl mx-auto px-5 pt-32"><div className="grid md:grid-cols-2 gap-10">
<img src={albums[20].coverImage} alt={w.photographer} className="w-full aspect-[4/5] object-cover"/>
<div><h1 className="font-serif text-5xl md:text-7xl">{w.photographer}</h1>
<p className="mt-6 text-char/80 leading-relaxed max-w-lg">Sample text. Replace with the photographer’s own introduction. No experience, awards or qualifications have been written here.</p>
<h2 className="font-serif text-2xl mt-8">Philosophy</h2><p className="mt-2 text-char/80 max-w-lg">Editable sample text about storytelling and how each session is approached.</p>
<Link to="/contact" className="btn btn-solid mt-8">Book a Session</Link></div></div>
<h2 className="font-serif text-4xl mt-20">Featured work</h2><div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">{[0,4,9].map(i=><AlbumCard key={i} a={albums[i]}/>)}</div></div>}
