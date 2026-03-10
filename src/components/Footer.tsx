import { Link } from "react-router-dom";
import { Instagram, Phone, MapPin, IceCream } from "lucide-react";

const c = {
  name: "The Waffle Co.",
  nameParts: {
    accent: "The Waffle",
    black: "Co."
  },
  phone: "919315554378",
  phoneDisplay: "+91 93155 54378",
  addressFull: "G-24, Single Story, Vijay Nagar Marg, Hudson Lane, Delhi, 110009",
  mapsLink: "https://maps.app.goo.gl/V8fnSiemTMGDNR379", // The link you provided
  instagram: "https://www.instagram.com/thewaffleco._hudsonlane/?hl=en", // Updated IG Link
  hours: "11:30 AM - 12:00 AM, Daily",
  footerDescription: "Hudson Lane's iconic pink dessert spot. Crafting the crunchiest Belgian waffles, fluffiest mini pancakes, and thickest shakes since day one.",
  popularItems: [
    "Nutella Waffle",
    "Red Velvet Waffle",
    "Belgian Dark Chocolate",
    "KitKat Thick Shake",
    "Special Mini Pancakes"
  ]
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-pink-100 text-gray-900 relative overflow-hidden">
      {/* Visual Accents */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF2D85] via-[#FF7F50] to-[#FF2D85]" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-pink-50 blur-3xl opacity-60" />

      <div className="container py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand Info */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-black text-3xl italic tracking-tighter mb-6">
              <span className="text-[#FF2D85]">{c.nameParts.accent}</span>
              <span className="text-gray-900">{c.nameParts.black}</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 font-medium">
              {c.footerDescription}
            </p>
            <div className="flex gap-4">
              <a
                href={c.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-pink-50 flex items-center justify-center text-[#FF2D85] hover:bg-[#FF2D85] hover:text-white transition-all duration-300 shadow-sm"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-black mb-6 text-xs uppercase tracking-[0.2em] text-gray-400">Navigate</h4>
            <ul className="space-y-4 text-sm">
              {["Home", "Menu", "About", "Gallery", "Contact"].map((label) => (
                <li key={label}>
                  <Link to={`/${label.toLowerCase() === 'home' ? '' : label.toLowerCase()}`} 
                    className="text-gray-700 font-bold hover:text-[#FF2D85] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Menu */}
          <div>
            <h4 className="font-black mb-6 text-xs uppercase tracking-[0.2em] text-gray-400">Best Sellers</h4>
            <ul className="space-y-4 text-sm text-gray-700 font-bold">
              {c.popularItems.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-pink-300 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-black mb-6 text-xs uppercase tracking-[0.2em] text-gray-400">Contact</h4>
            <ul className="space-y-6 text-sm text-gray-700 font-bold">
              <li>
                <a href={c.mapsLink} target="_blank" rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-[#FF2D85] transition-colors group">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-[#FF2D85]" />
                  <span className="leading-relaxed">{c.addressFull}</span>
                </a>
              </li>
              <li>
                <a href={`tel:+${c.phone}`}
                  className="flex items-center gap-3 hover:text-[#FF2D85] transition-colors group">
                  <Phone size={20} className="shrink-0 text-[#FF2D85]" />
                  {c.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-pink-50 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest font-black text-gray-400">
            © {new Date().getFullYear()} {c.name}. Sweetness Handcrafted.
          </p>
          <div className="flex items-center gap-2 bg-pink-50 px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <p className="text-[10px] uppercase tracking-widest font-black text-pink-600">{c.hours}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;