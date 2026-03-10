import { motion } from "framer-motion";
import whatsappLogo from "@/assets/whatsapp-logo.jpg";

/**
 * WhatsApp Button for The Waffle Co. Hudson Lane
 * Connected to: +91 93155 54378
 */
const WhatsAppButton = () => (
  <motion.a
    // Updated with TWC Hudson Lane official number
    href="https://wa.me/919315554378?text=Hey!%20I'm%20craving%20some%20waffles.%20Can%20I%20see%20the%20menu?"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Order Waffles on WhatsApp"
    className="fixed bottom-6 right-[22px] z-50 w-[60px] h-[60px] rounded-full shadow-2xl shadow-[#25D366]/40 hover:shadow-[#FF2D85]/30 transition-shadow overflow-hidden border-2 border-white"
    initial={{ scale: 0, opacity: 0, y: 20 }}
    animate={{ scale: 1, opacity: 1, y: 0 }}
    transition={{ 
      delay: 2, 
      type: "spring", 
      stiffness: 260, 
      damping: 20 
    }}
    whileHover={{ scale: 1.15, rotate: 5 }}
    whileTap={{ scale: 0.9 }}
  >
    <img 
      src={whatsappLogo} 
      alt="WhatsApp TWC" 
      className="w-full h-full object-cover rounded-full bg-white" 
    />
  </motion.a>
);

export default WhatsAppButton;