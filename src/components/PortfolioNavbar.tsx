import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", id: "hero" },
  { label: "About", id: "about" },
  { label: "Work", id: "work" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const PortfolioNavbar = () => {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;

      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        layout
        transition={{ layout: { type: "spring", stiffness: 190, damping: 28, mass: 0.7 }, type: "spring", stiffness: 170, damping: 26, mass: 0.7 }}
        animate={{ paddingTop: 8, paddingLeft: 12, paddingRight: 12 }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center"
      >
        <motion.div
          layout
          initial={{ y: -50, opacity: 0 }}
          animate={{
            y: 0,
            opacity: 1,
            width: "calc(100vw - 24px)",
            borderRadius: "18px",
            paddingLeft: 20,
            paddingRight: 20,
            paddingTop: 9,
            paddingBottom: 9,
          }}
          transition={{
            duration: 0.6,
            delay: 0.5,
            layout: { type: "spring", stiffness: 220, damping: 30, mass: 0.65 },
            type: "spring",
            stiffness: 170,
            damping: 26,
            mass: 0.72,
          }}
          className="liq-glass-refract liquid-glass-layer frost-velocity inline-flex items-center border border-white/10 bg-surface/70 glass-heavy shadow-lg shadow-black/30"
        >
          <button
            onClick={() => scrollTo("hero")}
            className="group magnetic-target w-9 h-9 rounded-full p-[2px] transition-all duration-300 flex-shrink-0 animate-subtle-breathe"
            style={{ background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)" }}
            data-magnetic="true"
          >
            <div className="w-full h-full rounded-full bg-bg flex items-center justify-center">
              <span className="text-[13px] font-display italic tracking-tighter text-text group-hover:scale-110 transition-transform duration-300">
                PK
              </span>
            </div>
          </button>

          <div className="w-px h-5 bg-stroke mx-1 hidden sm:block" />

          <div className="hidden sm:flex items-center">
            {NAV_LINKS.map((link) => (
              <motion.button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={`underline-trail micro-pop magnetic-target text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors duration-200 ${
                  activeSection === link.id
                    ? "text-text bg-stroke/50 active"
                    : "text-muted hover:text-text hover:bg-stroke/50"
                }`}
                data-magnetic="true"
              >
                {link.label}
              </motion.button>
            ))}
          </div>

          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 pointer-events-none">
            <span className="font-accent text-[11px] uppercase tracking-[0.35em] text-text/90">Y7XIFIED</span>
          </div>

          <div className="w-px h-5 bg-stroke mx-1 hidden sm:block" />

          <div className="relative group hidden sm:block ml-auto">
            <span
              className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ margin: "-2px", background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)" }}
            />
            <button
              onClick={() => scrollTo("contact")}
              className="btn-sheen magnetic-target relative z-10 inline-flex items-center text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 bg-surface backdrop-blur-md text-muted group-hover:text-text transition-colors duration-200"
              data-magnetic="true"
            >
              Say hi -&gt;
            </button>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className="sm:hidden ml-1 w-9 h-9 rounded-full flex items-center justify-center text-muted hover:text-text hover:bg-stroke/50 transition-colors"
          >
            <Menu className="w-4 h-4" />
          </button>
        </motion.div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-72 z-[61] glass-medium border-l border-stroke/50 p-8 flex flex-col"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="self-end w-10 h-10 rounded-full flex items-center justify-center text-muted hover:text-text hover:bg-stroke/50 transition-colors mb-8"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => {
                      scrollTo(link.id);
                      setMobileOpen(false);
                    }}
                    className={`text-left text-lg py-3 px-4 rounded-lg transition-colors ${
                      activeSection === link.id
                        ? "text-text bg-stroke/50"
                        : "text-muted hover:text-text hover:bg-stroke/30"
                    }`}
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>

              <div className="mt-auto">
                <button
                  onClick={() => {
                    scrollTo("contact");
                    setMobileOpen(false);
                  }}
                  className="btn-sheen w-full py-3 rounded-full text-sm font-medium text-bg bg-text hover:opacity-90 transition-opacity"
                >
                  Say hi -&gt;
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default PortfolioNavbar;
