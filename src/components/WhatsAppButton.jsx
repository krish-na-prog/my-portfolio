import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { contact } from "../data";

// Fixed WhatsApp chat button in the bottom-right corner.
export default function WhatsAppButton() {
  const number = contact.phone.replace(/\D/g, ""); // wa.me needs digits only, with country code
  const message = encodeURIComponent("Hi Krishna, I saw your portfolio and would like to connect.");

  return (
    <motion.a
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-3xl text-white shadow-lg shadow-black/25"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30" />
      <FaWhatsapp />
    </motion.a>
  );
}
