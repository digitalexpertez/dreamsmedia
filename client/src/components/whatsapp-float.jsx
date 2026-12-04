import { MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function WhatsAppFloat() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      className="whatsapp-float"
      href="https://wa.me/919162711976?text=Hello%20DREAMS%20MEDIA%2C%20I%27d%20like%20to%20discuss%20a%20project."
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with DREAMS MEDIA on WhatsApp"
      whileHover={reduceMotion ? undefined : { y: -3, scale: 1.03 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
    >
      <MessageCircle aria-hidden="true" />
      <span>Chat with us</span>
    </motion.a>
  );
}
