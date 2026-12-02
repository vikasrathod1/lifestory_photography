import {Routes,Route} from 'react-router-dom';import MainLayout from './layouts/MainLayout.jsx';
import Home from './pages/Home.jsx';import About from './pages/About.jsx';import Portfolio from './pages/Portfolio.jsx';import CategoryDetails from './pages/CategoryDetails.jsx';
import AlbumDetails from './pages/AlbumDetails.jsx';import Services from './pages/Services.jsx';import Contact from './pages/Contact.jsx';import NotFound from './pages/NotFound.jsx';
export default function App(){return <Routes><Route element={<MainLayout/>}><Route index element={<Home/>}/><Route path="about" element={<About/>}/>
<Route path="portfolio" element={<Portfolio/>}/><Route path="portfolio/:slug" element={<CategoryDetails/>}/><Route path="album/:slug" element={<AlbumDetails/>}/>
<Route path="services" element={<Services/>}/><Route path="contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Route></Routes>}
