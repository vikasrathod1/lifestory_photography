import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Instagram } from "lucide-react";
import {
  categories,
  albums,
  instagramImages,
  websiteSettings as w,
} from "../data/portfolioData.js";
import { services } from "../data/servicesData.js";
import { CategoryCard, AlbumCard } from "../components/Cards.jsx";
const why = [
  "Stories first",
  "Every frame is composed around the people in it.",
  "Natural direction",
  "Relaxed guidance so you look like yourself.",
  "Edited with care",
  "Consistent, timeless colour and tone.",
];
export default function Home() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 150]);
  return (
    <>
      <section className="relative h-screen min-h-[560px] overflow-hidden bg-ink text-bone">
        <motion.img
          style={{ y }}
          src={albums[0].coverImage.replace("1200/900", "1920/1280")}
          alt=""
          className="absolute inset-0 w-full h-[115%] object-cover opacity-60"
        />
        <div className="relative h-full max-w-7xl mx-auto px-5 flex flex-col justify-end pb-16 md:pb-24">
          {/* <p className="font-serif text-lg mb-4">LIFESTORY_CLICKER</p> */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="font-serif text-5xl sm:text-6xl md:text-8xl leading-[.95] max-w-4xl"
          >
            Every Picture Has a Story. Let’s Capture Yours.
          </motion.h1>
          <p className="mt-6 max-w-md text-bone/80">
            Weddings, families, portraits and the days in between, photographed
            by {w.photographer}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/portfolio" className="btn btn-light">
              Explore Our Portfolio
            </Link>
            <Link
              to="/contact"
              className="btn border-bone hover:bg-bone hover:text-ink"
            >
              Book a Session
            </Link>
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-5 mt-24">
        <h2 className="font-serif text-4xl md:text-6xl">Portfolio</h2>
        <p className="mt-3 text-char/70 max-w-lg">
          Eleven kinds of stories, each with its own albums.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {categories.slice(0, 6).map((c, i) => (
            <div key={c.id} className={i % 4 === 0 ? "md:row-span-2" : ""}>
              <CategoryCard c={c} tall={i % 4 === 0} />
            </div>
          ))}
        </div>
        <Link to="/portfolio" className="btn btn-line mt-8">
          View all 11 categories
        </Link>
      </section>
      <section className="max-w-7xl mx-auto px-5 mt-24">
        <h2 className="font-serif text-4xl md:text-5xl">Selected albums</h2>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 4, 7, 9, 13, 16].map(
            (i) => albums[i] && <AlbumCard key={albums[i].id} a={albums[i]} />,
          )}
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-5 mt-24 grid md:grid-cols-2 gap-10 items-center">
        <img
          loading="lazy"
          src={albums[20].coverImage}
          alt={w.photographer}
          className="w-full aspect-[4/5] object-cover"
        />
        <div>
          <h2 className="font-serif text-4xl md:text-5xl">{w.photographer}</h2>
          <p className="mt-5 text-char/80 leading-relaxed max-w-md">
            Sample biography text. Replace with the photographer’s own words
            about how he works and what he looks for.
          </p>
          <Link to="/about" className="btn btn-line mt-6">
            About the photographer
          </Link>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-5 mt-24">
        <h2 className="font-serif text-4xl md:text-5xl">Services</h2>
        <ul className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
          {services.map((s) => (
            <li key={s.id}>
              <Link
                to="/services"
                className="flex justify-between py-4 font-serif text-xl md:text-2xl hover:pl-3 transition-all"
              >
                <span>{s.title}</span>
                <span className="text-sm font-sans text-char/60 self-center">
                  {s.price}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-sand mt-24 py-20">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="font-serif text-4xl md:text-5xl">Why choose us</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-10">
            {[0, 2, 4].map((i) => (
              <div key={i}>
                <h3 className="font-serif text-2xl">{why[i]}</h3>
                <p className="mt-2 text-char/80">{why[i + 1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-5 mt-24">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <h2 className="font-serif text-4xl md:text-5xl">On Instagram</h2>
          <a
            href={w.instagram}
            target="_blank"
            rel="noreferrer"
            className="btn btn-line"
          >
            <Instagram size={18} />
            Follow on Instagram
          </a>
        </div>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-6 gap-2">
          {instagramImages.map((s, i) => (
            <a
              key={i}
              href={w.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Instagram profile"
              className="zoom block aspect-square overflow-hidden"
            >
              <img
                loading="lazy"
                src={s}
                alt=""
                className="w-full h-full object-cover"
              />
            </a>
          ))}
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-5 mt-24 text-center">
        <h2 className="font-serif text-4xl md:text-6xl">
          Let’s plan your session
        </h2>
        <Link to="/contact" className="btn btn-solid mt-8">
          Book a Session
        </Link>
      </section>
    </>
  );
}
