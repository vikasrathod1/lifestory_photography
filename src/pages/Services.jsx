import {Link} from 'react-router-dom';import {services} from '../data/servicesData.js';
export default function Services(){return <div className="max-w-7xl mx-auto px-5 pt-32"><h1 className="font-serif text-5xl md:text-7xl">Services</h1>
<div className="mt-12 space-y-16">{services.map((s,i)=><div key={s.id} className="grid md:grid-cols-2 gap-6 items-center">
<img loading="lazy" src={s.image} alt={s.title} className={`w-full aspect-[4/3] object-cover ${i%2?'md:order-2':''}`}/>
<div><h2 className="font-serif text-3xl md:text-4xl">{s.title}</h2><p className="mt-3 text-char/80 max-w-md">{s.description}</p><p className="mt-3 text-sm">{s.price}</p>
<Link to={`/contact?service=${encodeURIComponent(s.title)}`} className="btn btn-line mt-5">Enquire about {s.title.replace(' Photography','')}</Link></div></div>)}</div></div>}
