import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Instagram } from "lucide-react";
import { websiteSettings } from "../data/portfolioData.js";
const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/portfolio", "Portfolio"],
  ["/services", "Services"],
  ["/contact", "Contact"],
];
export default function Navbar() {
  const [s, setS] = useState(false),
    [o, setO] = useState(false),
    { pathname } = useLocation();
  useEffect(() => {
    const f = () => setS(scrollY > 40);
    f();
    addEventListener("scroll", f);
    return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => setO(false), [pathname]);
  const solid = s || o || pathname !== "/";
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${solid ? "bg-bone/95 backdrop-blur text-ink shadow-sm" : "text-bone"}`}
    >
      <div className="max-w-7xl mx-auto px-5 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="font-serif text-xl md:text-2xl">
          LifeStory_Clicker
        </Link>
        <nav className="hidden lg:flex items-center gap-8 text-sm">
          {links.map(([t, l]) => (
            <NavLink
              key={t}
              to={t}
              end={t === "/"}
              className={({ isActive }) =>
                `pb-1 border-b ${isActive ? "border-current" : "border-transparent hover:border-current/50"}`
              }
            >
              {l}
            </NavLink>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={websiteSettings.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <Instagram size={20} />
          </a>
          <Link
            to="/contact"
            className={`btn ${solid ? "btn-solid" : "btn-light"}`}
          >
            Book a Session
          </Link>
        </div>
        <button
          className="lg:hidden p-2"
          aria-label="Toggle menu"
          aria-expanded={o}
          onClick={() => setO(!o)}
        >
          {o ? <X /> : <Menu />}
        </button>
      </div>
      {o && (
        <div className="lg:hidden bg-bone text-ink px-5 pb-6 flex flex-col gap-4 text-lg">
          {links.map(([t, l]) => (
            <Link key={t} to={t}>
              {l}
            </Link>
          ))}
          <a
            href={websiteSettings.instagram}
            target="_blank"
            rel="noreferrer"
            className="flex gap-2 items-center"
          >
            <Instagram size={20} />
            Instagram
          </a>
          <Link to="/contact" className="btn btn-solid">
            Book a Session
          </Link>
        </div>
      )}
    </header>
  );
}
