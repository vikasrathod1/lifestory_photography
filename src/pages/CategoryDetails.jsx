import {Link,useParams} from 'react-router-dom';import {getCategory,albumsOf} from '../data/portfolioData.js';import {AlbumCard} from '../components/Cards.jsx';import NotFound from './NotFound.jsx';
export default function CategoryDetails(){const {slug}=useParams();const c=getCategory(slug);if(!c)return <NotFound/>;
return <div className="max-w-7xl mx-auto px-5 pt-32"><Link to="/portfolio" className="text-sm underline underline-offset-4">All categories</Link>
<h1 className="font-serif text-5xl md:text-7xl mt-4">{c.title}</h1><p className="mt-3 text-char/70 max-w-lg">{c.description}</p>
<div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">{albumsOf(c.id).map(a=><AlbumCard key={a.id} a={a}/>)}</div></div>}
