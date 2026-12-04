import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import heroImg from "../assets/profile.jpg";
import { scrollToSection } from "../utils/scroll";

const heroTranslations = {
  el: {
    hello: "Γεια σου, είμαι η",
    firstName: "Δήμητρα",
    lastName: "Λάμπρου",
    roles: [
      "Ερευνήτρια Τεχνητής Νοημοσύνης",
      "Αναλύτρια Δεδομένων",
      "Πληροφορικός",
      "Μαθηματικός",
      "Υποψήφια Διδάκτορας",
      "Δημιουργός Ιστοσελίδων",
    ],
    motto:
      "Μετασχηματίζοντας την Εκπαίδευση μέσα από την Τεχνητή Νοημοσύνη, τα Μαθηματικά και τα Δεδομένα.",
    explore: "Εξερεύνησε το έργο μου",
    cv: "Δες το Βιογραφικό",
  },

  en: {
    hello: "Hello, I'm",
    firstName: "Dimitra",
    lastName: "Lamprou",
    roles: [
      "AI Researcher",
      "Data Analyst",
      "Computer Scientist",
      "Mathematician",
      "PhD Candidate",
      "Web Designer",
    ],
    motto:
      "Transforming Education through Artificial Intelligence, Mathematics and Data.",
    explore: "Explore My Work",
    cv: "View CV",
  },
};

function Hero({ language }) {
  const content = heroTranslations[language];

  const [typedText, setTypedText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setTypedText("");
    setRoleIndex(0);
    setIsDeleting(false);
  }, [language]);

  useEffect(() => {
    const currentRole = content.roles[roleIndex];

    const typingTimer = setTimeout(
      () => {
        if (!isDeleting) {
          const nextText = currentRole.slice(0, typedText.length + 1);
          setTypedText(nextText);

          if (nextText === currentRole) {
            setTimeout(() => {
              setIsDeleting(true);
            }, 1400);
          }
        } else {
          const nextText = currentRole.slice(0, typedText.length - 1);
          setTypedText(nextText);

          if (nextText === "") {
            setIsDeleting(false);
            setRoleIndex(
              (previousIndex) =>
                (previousIndex + 1) % content.roles.length
            );
          }
        }
      },
      isDeleting ? 45 : 90
    );

    return () => clearTimeout(typingTimer);
  }, [
    typedText,
    isDeleting,
    roleIndex,
    content.roles,
  ]);

  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 items-center gap-14 px-6 pb-20 pt-32 sm:px-8 md:grid-cols-[1.15fr_0.85fr] md:pt-36 lg:gap-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="order-2 md:order-1"
      >
        <p className="mb-6 flex items-center gap-4 text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">
          <span aria-hidden="true" className="h-px w-10 bg-cyan-300/60" />
          {content.hello}
        </p>

        <h1 className="mb-8 font-display text-6xl font-light leading-[0.98] tracking-tight text-cyan-50 sm:text-7xl lg:text-8xl">
          {content.firstName}
          <br />
          <span className="bg-gradient-to-r from-cyan-300 via-violet-300 to-pink-300 bg-clip-text pr-3 italic text-transparent">{content.lastName}</span>
        </h1>

        <p
          aria-live="off"
          className="mb-7 min-h-[36px] text-xl font-light tracking-wide text-slate-200 sm:text-2xl"
        >
          {typedText}
          <span className="ml-0.5 animate-pulse font-thin text-cyan-300">|</span>
        </p>

        <p className="mb-10 max-w-xl border-l border-cyan-300/40 pl-5 font-display text-xl italic leading-relaxed text-slate-300 md:text-2xl">
          {content.motto}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("about");
            }}
            className="whitespace-nowrap rounded-full bg-gradient-to-r from-cyan-300 via-violet-300 to-pink-300 px-7 py-3.5 text-center font-semibold tracking-wide text-slate-950 shadow-[0_10px_40px_rgba(196,160,255,0.45)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_50px_rgba(196,160,255,0.6)]"
          >
            {content.explore}
          </a>

          <a
            href="#cv"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("cv");
            }}
            className="whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-center font-semibold tracking-wide text-white backdrop-blur-xl transition-colors duration-300 hover:border-cyan-300 hover:bg-cyan-300/10"
          >
            {content.cv}
          </a>
        </div>
      </motion.div>

      <motion.div
        className="order-1 flex justify-center md:order-2 md:justify-end"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: "easeOut", delay: 0.15 }}
      >
        <div className="relative w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[380px]">
          {/* φωτεινή λάμψη πίσω από τη φωτογραφία */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-t-full bg-gradient-to-br from-cyan-400/50 via-violet-500/50 to-pink-400/50 blur-2xl"
          />
          {/* πλαίσιο σε διαβάθμιση */}
          <div className="relative rounded-t-full bg-gradient-to-br from-cyan-300 via-violet-300 to-pink-300 p-[3px] shadow-[0_30px_80px_rgba(20,10,60,0.5)]">
            <img
              src={heroImg}
              alt={language === "el" ? "Δήμητρα Λάμπρου" : "Dimitra Lamprou"}
              width="800"
              height="1000"
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-t-full object-cover object-[50%_30%]"
            />
          </div>

        </div>
      </motion.div>
    </section>
  );
}

export default Hero;