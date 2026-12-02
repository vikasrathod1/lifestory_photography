import {useEffect} from 'react';import {Outlet,useLocation} from 'react-router-dom';import {motion} from 'framer-motion';import Navbar from '../components/Navbar.jsx';import Footer from '../components/Footer.jsx';
export default function MainLayout(){const {pathname}=useLocation();useEffect(()=>{scrollTo(0,0)},[pathname]);
return <><Navbar/><motion.main key={pathname} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.5}}><Outlet/></motion.main><Footer/></>}
