// import { useState } from "react";
// import { useSearchParams } from "react-router-dom";
// import { Mail, MessageCircle, Instagram } from "lucide-react";
// import { websiteSettings as w, whatsappLink } from "../data/portfolioData.js";
// import { services } from "../data/servicesData.js";
// const cls = "mt-1 w-full border border-ink/30 bg-transparent px-3 py-3";
// export default function Contact() {
//   const [sp] = useSearchParams();
//   const [v, setV] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     service: sp.get("service") || "",
//     date: "",
//     message: "",
//   });
//   const [e, setE] = useState({}),
//     [done, setDone] = useState(false);
//   const set = (k) => (x) => setV({ ...v, [k]: x.target.value });
//   const submit = (ev) => {
//     ev.preventDefault();
//     const r = {};
//     if (!v.name.trim()) r.name = "Enter your name.";
//     if (!/^[+\d][\d\s-]{7,}$/.test(v.phone.trim()))
//       r.phone = "Enter a valid phone number.";
//     if (!/^\S+@\S+\.\S+$/.test(v.email))
//       r.email = "Enter a valid email address.";
//     if (!v.service) r.service = "Choose a service.";
//     if (v.message.trim().length < 10)
//       r.message = "Write at least 10 characters.";
//     setE(r);
//     setDone(!Object.keys(r).length);
//   };
//   const err = (k) =>
//     e[k] && (
//       <span role="alert" className="text-sm text-red-700">
//         {e[k]}
//       </span>
//     );
//   const field = (k, label, type = "text") => (
//     <label className="block">
//       <span className="text-sm">{label}</span>
//       <input type={type} value={v[k]} onChange={set(k)} className={cls} />
//       {err(k)}
//     </label>
//   );
//   return (
//     <div className="max-w-5xl mx-auto px-5 pt-32">
//       <h1 className="font-serif text-5xl md:text-7xl">Book a session</h1>
//       <div className="grid md:grid-cols-5 gap-12 mt-10">
//         <div className="md:col-span-2 space-y-4 text-sm">
//           <p className="font-serif text-2xl">{w.photographer}</p>
//           <a
//             className="flex gap-2 items-center hover:underline"
//             href={`mailto:${w.email}`}
//           >
//             <Mail size={18} />
//             {w.email}
//           </a>
//           <a
//             className="btn btn-solid w-full"
//             href={whatsappLink()}
//             target="_blank"
//             rel="noreferrer"
//           >
//             <MessageCircle size={18} />
//             Message on WhatsApp
//           </a>
//           <a
//             className="flex gap-2 items-center hover:underline"
//             href={w.instagram}
//             target="_blank"
//             rel="noreferrer"
//           >
//             <Instagram size={18} />
//             Instagram profile
//           </a>
//           <p className="text-char/60">
//             Contact details are placeholders until the client supplies real
//             ones.
//           </p>
//         </div>
//         {done ? (
//           <div className="md:col-span-3 border border-ink/30 p-6" role="status">
//             <h2 className="font-serif text-3xl">Form checked (demo)</h2>
//             <p className="mt-3 text-char/80">
//               This is a static website: your enquiry was not sent or stored. To
//               reach the photographer, use WhatsApp or email.
//             </p>
//             <a
//               className="btn btn-solid mt-5"
//               href={whatsappLink(`Hi, I'm ${v.name}. ${v.message}`)}
//               target="_blank"
//               rel="noreferrer"
//             >
//               Send this on WhatsApp
//             </a>
//           </div>
//         ) : (
//           <form
//             onSubmit={submit}
//             noValidate
//             className="md:col-span-3 space-y-4"
//           >
//             {field("name", "Name")}
//             {field("phone", "Phone", "tel")}
//             {field("email", "Email", "email")}
//             <label className="block">
//               <span className="text-sm">Service</span>
//               <select
//                 value={v.service}
//                 onChange={set("service")}
//                 className={cls}
//               >
//                 <option value="">Select a service</option>
//                 {services.map((s) => (
//                   <option key={s.id}>{s.title}</option>
//                 ))}
//               </select>
//               {err("service")}
//             </label>
//             {field("date", "Event date", "date")}
//             <label className="block">
//               <span className="text-sm">Message</span>
//               <textarea
//                 rows="4"
//                 value={v.message}
//                 onChange={set("message")}
//                 className={cls}
//               />
//               {err("message")}
//             </label>
//             <button className="btn btn-solid">Check my enquiry</button>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// }




import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import emailjs from "@emailjs/browser";
import {
  Mail,
  MessageCircle,
  Instagram,
  CheckCircle,
  Loader2,
} from "lucide-react";

import {
  websiteSettings as w,
  whatsappLink,
} from "../data/portfolioData.js";

import { services } from "../data/servicesData.js";

const cls =
  "mt-1 w-full border border-ink/30 bg-transparent px-3 py-3 outline-none focus:border-ink";

const initialValues = {
  name: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  message: "",
};

export default function Contact() {
  const [sp] = useSearchParams();

  const [v, setV] = useState({
    ...initialValues,
    service: sp.get("service") || "",
  });

  const [e, setE] = useState({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const set = (key) => (event) => {
    setV((prev) => ({
      ...prev,
      [key]: event.target.value,
    }));

    setE((prev) => ({
      ...prev,
      [key]: "",
    }));
  };

  const validate = () => {
    const errors = {};

    if (!v.name.trim()) {
      errors.name = "Enter your name.";
    }

    if (!/^[+\d][\d\s-]{7,}$/.test(v.phone.trim())) {
      errors.phone = "Enter a valid phone number.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
      errors.email = "Enter a valid email address.";
    }

    if (!v.service) {
      errors.service = "Please select a service.";
    }

    if (v.message.trim().length < 10) {
      errors.message = "Write at least 10 characters.";
    }

    return errors;
  };

  const submit = async (ev) => {
    ev.preventDefault();

    const errors = validate();
    setE(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceID || !templateID || !publicKey) {
        throw new Error("EmailJS configuration is missing.");
      }

      const templateParams = {
        name: v.name,
        phone: v.phone,
        email: v.email,
        service: v.service,
        date: v.date || "Not specified",
        message: v.message,
      };

      await emailjs.send(
        serviceID,
        templateID,
        templateParams,
        publicKey
      );

      setDone(true);
    } catch (error) {
      console.error("EmailJS Error:", error);

      alert(
        "Unable to send your enquiry. Please try again or contact us through WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  const err = (key) =>
    e[key] && (
      <span role="alert" className="text-sm text-red-700">
        {e[key]}
      </span>
    );

  const field = (key, label, type = "text") => (
    <label className="block">
      <span className="text-sm">{label}</span>

      <input
        type={type}
        value={v[key]}
        onChange={set(key)}
        className={cls}
        placeholder={`Enter ${label.toLowerCase()}`}
      />

      {err(key)}
    </label>
  );

  return (
    <div className="max-w-5xl mx-auto px-5 pt-32">
      <h1 className="font-serif text-5xl md:text-7xl">
        Book a session
      </h1>

      <div className="grid md:grid-cols-5 gap-12 mt-10">

        {/* Contact Information */}

        <div className="md:col-span-2 space-y-4 text-sm">
          <p className="font-serif text-2xl">
            {w.photographer}
          </p>

          <a
            className="flex gap-2 items-center hover:underline"
            href={`mailto:${w.email}`}
          >
            <Mail size={18} />
            {w.email}
          </a>

          <a
            className="btn btn-solid w-full"
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} />
            Message on WhatsApp
          </a>

          <a
            className="flex gap-2 items-center hover:underline"
            href={w.instagram}
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={18} />
            Instagram profile
          </a>
        </div>

        {/* Success Message */}

        {done ? (
          <div
            className="md:col-span-3 border border-ink/30 p-6"
            role="status"
          >
            <CheckCircle size={40} className="mb-4" />

            <h2 className="font-serif text-3xl">
              Enquiry Sent Successfully!
            </h2>

            <p className="mt-3 text-char/80">
              Thank you for contacting us. Your enquiry
              has been sent successfully. We will contact
              you soon.
            </p>

            <button
              type="button"
              className="btn btn-solid mt-5"
              onClick={() => {
                setV({
                  ...initialValues,
                  service: sp.get("service") || "",
                });
                setE({});
                setDone(false);
              }}
            >
              Send Another Enquiry
            </button>
          </div>
        ) : (

          /* Contact Form */

          <form
            onSubmit={submit}
            noValidate
            className="md:col-span-3 space-y-4"
          >
            {field("name", "Name")}

            {field("phone", "Phone", "tel")}

            {field("email", "Email", "email")}

            <label className="block">
              <span className="text-sm">Service</span>

              <select
                value={v.service}
                onChange={set("service")}
                className={cls}
              >
                <option value="">Select a service</option>

                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>

              {err("service")}
            </label>

            {field("date", "Event date", "date")}

            <label className="block">
              <span className="text-sm">Message</span>

              <textarea
                rows={4}
                value={v.message}
                onChange={set("message")}
                className={cls}
                placeholder="Tell us about your photography requirements..."
              />

              {err("message")}
            </label>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-solid flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Mail size={18} />
                  Send Enquiry
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

