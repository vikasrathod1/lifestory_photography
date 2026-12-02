// import { Link } from "react-router-dom";
// import { Instagram } from "lucide-react";
// import { websiteSettings as w, whatsappLink } from "../data/portfolioData.js";
// export default function Footer() {
//   return (
//     <footer className="bg-ink text-bone mt-24">
//       <div className="max-w-7xl mx-auto px-5 py-14 grid gap-10 md:grid-cols-3">
//         <div>
//           <p className="font-serif text-3xl">{w.brand}</p>
//           <p className="text-bone/70 mt-3 text-sm max-w-xs">
//             Photography by {w.photographer}. Every picture has a story.
//           </p>
//         </div>
//         <div className="flex flex-col gap-2 text-sm">
//           {[
//             ["/portfolio", "Portfolio"],
//             ["/services", "Services"],
//             ["/about", "About"],
//             ["/contact", "Contact"],
//           ].map(([t, l]) => (
//             <Link key={t} to={t} className="hover:underline">
//               {l}
//             </Link>
//           ))}
//         </div>
//         <div className="flex flex-col gap-2 text-sm">
//           <a href={`mailto:${w.email}`} className="hover:underline">
//             {w.email}
//           </a>
//           <a
//             href={whatsappLink()}
//             target="_blank"
//             rel="noreferrer"
//             className="hover:underline"
//           >
//             WhatsApp
//           </a>
//           <a
//             href={w.instagram}
//             target="_blank"
//             rel="noreferrer"
//             className="inline-flex gap-2 items-center hover:underline"
//           >
//             <Instagram size={18} />
//             Instagram
//           </a>
//         </div>
//       </div>
//       <p className="text-center text-xs text-bone/50 pb-8">
//         © {new Date().getFullYear()} {w.brand}
//       </p>
//     </footer>
//   );
// }

import { Link } from "react-router-dom";
import {
  Instagram,
  Facebook,
  Camera,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Heart,
  MessageCircle,
  ChevronRight,
} from "lucide-react";

import {
  websiteSettings as w,
  whatsappLink,
} from "../data/portfolioData.js";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = [
    ["/", "Home"],
    ["/portfolio", "Portfolio"],
    ["/services", "Services"],
    ["/about", "About Us"],
    ["/contact", "Contact"],
  ];

  const services = [
    "Wedding Photography",
    "Pre-Wedding Photography",
    "Engagement Photography",
    "Couple Photography",
    "Birthday Photography",
    "Portrait Photography",
  ];

  return (
    <footer className="bg-ink text-bone mt-24">

      {/* Top CTA Section */}
      <div className="max-w-7xl mx-auto px-5 pt-16 pb-12">
        <div className="border border-bone/15 rounded-2xl p-7 md:p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <p className="uppercase tracking-[0.25em] text-xs text-bone/50 mb-3">
              Let's Create Something Beautiful
            </p>
            <h2 className="font-serif text-3xl md:text-4xl">
              Your Moments, Our Memories.
            </h2>
            <p className="text-bone/60 text-sm mt-3 max-w-xl">
              Every moment deserves to be remembered. Let's capture your
              beautiful stories together.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-bone text-ink px-6 py-3 rounded-full text-sm font-medium hover:opacity-80 transition shrink-0"
          >
            Book a Session
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 pb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full border border-bone/30 flex items-center justify-center">
                <Camera size={21} />
              </div>
              <div>
                <h3 className="font-serif text-2xl">{w.brand}</h3>
                <p className="text-[10px] tracking-[0.3em] text-bone/50 uppercase">
                  Photography Studio
                </p>
              </div>
            </div>

            <p className="text-sm leading-7 text-bone/60 max-w-xs">
              Photography by {w.photographer}. We capture emotions,
              beautiful moments and timeless memories through our lens.
            </p>

            <div className="flex items-center gap-4 mt-7">
              <a
                href={w.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-bone/20 flex items-center justify-center hover:bg-bone hover:text-ink transition"
              >
                <Instagram size={18} />
              </a>

              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-bone/20 flex items-center justify-center hover:bg-bone hover:text-ink transition"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl mb-6">Quick Links</h4>

            <ul className="space-y-4 text-sm text-bone/60">
              {navigation.map(([path, label]) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="flex items-center gap-2 hover:text-bone transition group"
                  >
                    <ChevronRight
                      size={14}
                      className="opacity-50 group-hover:translate-x-1 transition"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-xl mb-6">Our Services</h4>

            <ul className="space-y-4 text-sm text-bone/60">
              {services.map((service) => (
                <li key={service} className="flex items-start gap-2">
                  <Camera size={14} className="mt-0.5 shrink-0 opacity-50" />
                  <span className="hover:text-bone transition cursor-default">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl mb-6">Get In Touch</h4>

            <div className="space-y-5 text-sm text-bone/60">

              <a
                href={`mailto:${w.email}`}
                className="flex items-start gap-3 hover:text-bone transition"
              >
                <Mail size={17} className="mt-0.5 shrink-0" />
                <span>{w.email}</span>
              </a>

              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 hover:text-bone transition"
              >
                <Phone size={17} className="mt-0.5 shrink-0" />
                <span>Contact us on WhatsApp</span>
              </a>

              <div className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0" />
                <span>Available for photography bookings and events</span>
              </div>

            </div>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-7 border border-bone/30 rounded-full px-5 py-3 text-sm hover:bg-bone hover:text-ink transition"
            >
              <MessageCircle size={17} />
              Let's Talk
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-bone/15 mt-14 pt-7 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-xs text-bone/50 text-center md:text-left">
            © {currentYear} {w.brand}. All Rights Reserved.
          </p>

          <p className="text-xs text-bone/50 flex items-center gap-1">
            Crafted with <Heart size={12} className="fill-current" /> for
            beautiful memories.
          </p>

          <Link
            to="/contact"
            className="text-xs text-bone/60 hover:text-bone transition"
          >
            Book Your Photography Session →
          </Link>

        </div>
      </div>
    </footer>
  );
}
