import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

/**
 * Directions Floating Button for The Waffle Co. Hudson Lane
 * Links to: G-24, SINGLE STORY, Vijay Nagar Marg
 */
const DirectionsButton = () => {
  // Direct Google Maps link for the Hudson Lane branch
  const mapsUrl = "https://maps.app.goo.gl/V8fnSiemTMGDNR379"; 

  return (
    <motion.a
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-[102px] right-[22px] z-40 w-[60px] h-[60px] rounded-full shadow-2xl shadow-pink-200 hover:shadow-pink-300 hover:scale-105 transition-all duration-300 flex items-center justify-center bg-white border-2 border-pink-50 hover:bg-pink-50 group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.8, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1, rotate: -5 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Get Directions to TWC"
    >
      <MapPin className="w-7 h-7 text-[#FF2D85] group-hover:animate-bounce" />
    </motion.a>
  );
};

export default DirectionsButton;