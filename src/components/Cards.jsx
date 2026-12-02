import {Link} from 'react-router-dom';
export function CategoryCard({c,tall}){return <Link to={`/portfolio/${c.slug}`} className={`zoom group relative block overflow-hidden bg-char ${tall?'aspect-[3/4] md:aspect-[4/5]':'aspect-[4/3]'}`}>
<img loading="lazy" src={c.coverImage} alt={`${c.title} cover`} className="absolute inset-0 w-full h-full object-cover"/>
<div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"/>
<div className="absolute bottom-0 p-5 md:p-7 text-bone"><h3 className="font-serif text-2xl md:text-3xl">{c.title}</h3>
<p className="text-sm text-bone/80 mt-1 max-w-xs">{c.description}</p>
<p className="text-xs mt-3 underline underline-offset-4">{c.albumCount} albums · Explore Albums</p></div></Link>}
export function AlbumCard({a}){return <Link to={`/album/${a.slug}`} className="zoom group block">
<div className="aspect-[4/3] overflow-hidden bg-char"><img loading="lazy" src={a.coverImage} alt={`${a.title} cover`} className="w-full h-full object-cover"/></div>
<h3 className="font-serif text-2xl mt-4">{a.title}</h3><p className="text-sm text-char/70 mt-1">{a.description}</p>
<p className="text-sm mt-2 underline underline-offset-4">{a.photographs.length} photographs · View Album</p></Link>}
