import {useState} from 'react';import Lightbox from './Lightbox.jsx';
export default function ImageGallery({photos}){const [i,setI]=useState(null);
return <><div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [&>*]:mb-4">
{photos.map((p,n)=><button key={p.id} onClick={()=>setI(n)} aria-label={`Open ${p.alt}`} className="zoom block w-full overflow-hidden break-inside-avoid">
<img loading="lazy" src={p.image} alt={p.alt} className="w-full h-auto"/></button>)}</div>
<Lightbox photos={photos} index={i} onClose={()=>setI(null)} onChange={setI}/></>}
