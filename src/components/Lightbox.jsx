import {useEffect} from 'react';import {AnimatePresence,motion} from 'framer-motion';import {X,ChevronLeft,ChevronRight} from 'lucide-react';
export default function Lightbox({photos,index,onClose,onChange}){
const open=index!==null,n=photos.length;
const go=d=>onChange((index+d+n)%n);
useEffect(()=>{if(!open)return;const k=e=>{if(e.key==='Escape')onClose();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};
window.addEventListener('keydown',k);document.body.style.overflow='hidden';return()=>{window.removeEventListener('keydown',k);document.body.style.overflow=''}});
return <AnimatePresence>{open&&<motion.div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
<div className="absolute top-0 inset-x-0 flex justify-between items-center p-4 text-bone text-sm"><span>{index+1} / {n}</span>
<button aria-label="Close" onClick={onClose} className="p-2"><X/></button></div>
<button aria-label="Previous photo" onClick={e=>{e.stopPropagation();go(-1)}} className="absolute left-2 md:left-6 p-2 text-bone"><ChevronLeft size={36}/></button>
<motion.img key={index} src={photos[index].image} alt={photos[index].alt} onClick={e=>e.stopPropagation()}
className="max-h-[82vh] max-w-[88vw] object-contain" initial={{opacity:0,scale:.97}} animate={{opacity:1,scale:1}}/>
<button aria-label="Next photo" onClick={e=>{e.stopPropagation();go(1)}} className="absolute right-2 md:right-6 p-2 text-bone"><ChevronRight size={36}/></button>
</motion.div>}</AnimatePresence>}
