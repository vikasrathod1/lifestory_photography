import {Link,useParams} from 'react-router-dom';import {getAlbum,getCategory,albums,whatsappLink} from '../data/portfolioData.js';import ImageGallery from '../components/ImageGallery.jsx';import {AlbumCard} from '../components/Cards.jsx';import NotFound from './NotFound.jsx';
export default function AlbumDetails(){const {slug}=useParams();const a=getAlbum(slug);if(!a)return <NotFound/>;const c=getCategory(a.categoryId);
const related=[...albums.filter(x=>x.categoryId===a.categoryId&&x.id!==a.id),...albums.filter(x=>x.categoryId!==a.categoryId)].slice(0,3);
return <div><div className="relative h-[60vh] min-h-[360px] bg-ink text-bone"><img src={a.coverImage} alt={`${a.title} cover`} className="absolute inset-0 w-full h-full object-cover opacity-55"/>
<div className="relative h-full max-w-7xl mx-auto px-5 flex flex-col justify-end pb-10"><Link to={`/portfolio/${c.slug}`} className="text-sm underline underline-offset-4">{c.title}</Link>
<h1 className="font-serif text-5xl md:text-7xl mt-2">{a.title}</h1><p className="mt-3 max-w-lg text-bone/80">{a.description}</p></div></div>
<div className="max-w-7xl mx-auto px-5 mt-12"><p className="text-sm text-char/70 mb-6">{a.photographs.length} photographs</p><ImageGallery photos={a.photographs}/>
<div className="flex flex-wrap gap-3 mt-10"><Link to={`/portfolio/${c.slug}`} className="btn btn-line">Back to {c.title}</Link>
<a href={whatsappLink(`Hi, I liked the ${a.title} album and would like to book a session.`)} target="_blank" rel="noreferrer" className="btn btn-solid">Book a Session on WhatsApp</a></div>
<h2 className="font-serif text-3xl md:text-4xl mt-20">Related albums</h2><div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">{related.map(r=><AlbumCard key={r.id} a={r}/>)}</div></div></div>}
