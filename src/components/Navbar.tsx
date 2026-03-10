import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, IceCream } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PHONE = "919315554378"; // TWC Hudson Lane Official

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "Our Story" },
  { to: "/gallery", label: "Vibe" },
  { to: "/contact", label: "Find Us" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  const isHome = location.pathname === "/";
  const showSolid = scrolled || !isHome;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        showSolid
          ? "bg-white/95 backdrop-blur-md border-b border-pink-100 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 font-black text-2xl tracking-tighter italic">
          <IceCream className={showSolid ? "text-[#FF2D85]" : "text-white"} size={28} />
          <div className="flex flex-col leading-none">
            <span className={showSolid ? "text-[#FF2D85]" : "text-white drop-shadow-md"}>THE WAFFLE</span>
            <span className={showSolid ? "text-gray-900" : "text-white/90 drop-shadow-md"}>CO.</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`text-xs uppercase tracking-widest font-black transition-colors relative py-1 block ${
                  location.pathname === l.to
                    ? showSolid ? "text-[#FF2D85]" : "text-pink-300"
                    : showSolid ? "text-gray-600 hover:text-[#FF2D85]" : "text-white/80 hover:text-white"
                }`}
              >
                {l.label}
                {location.pathname === l.to && (
                  <motion.div
                    layoutId="nav-indicator"
                    className={`absolute -bottom-0.5 left-0 right-0 h-1 rounded-full ${showSolid ? "bg-[#FF2D85]" : "bg-pink-400"}`}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href={`tel:+${PHONE}`}
          className={`hidden md:inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-black transition-all duration-300 ${
            showSolid
              ? "bg-[#FF2D85] text-white hover:bg-[#D41B6B] hover:shadow-lg hover:shadow-pink-200"
              : "bg-white/20 backdrop-blur-sm text-white border border-white/30 hover:bg-white/30"
          }`}
        >
          <Phone size={16} />
          ORDER NOW
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden p-2 transition-colors ${showSolid ? "text-gray-800 hover:text-[#FF2D85]" : "text-white hover:text-pink-300"}`}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-pink-50 bg-white overflow-hidden shadow-2xl"
          >
            <ul className="flex flex-col p-6 gap-2">
              {navLinks.map((l, i) => (
                <motion.li key={l.to} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={`block py-4 px-5 rounded-2xl text-sm font-black uppercase tracking-widest transition-colors ${
                      location.pathname === l.to
                        ? "bg-pink-50 text-[#FF2D85] border border-pink-100"
                        : "text-gray-700 hover:bg-pink-50"
                    }`}
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                <a href={`tel:+${PHONE}`} className="flex items-center justify-center gap-2 py-4 px-5 rounded-2xl bg-[#FF2D85] text-white text-sm font-black mt-4 shadow-lg shadow-pink-200 uppercase">
                  <Phone size={16} /> Call to Order
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;