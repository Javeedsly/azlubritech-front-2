import { FaWhatsapp } from "react-icons/fa6";

const WHATSAPP_HREF =
  "https://api.whatsapp.com/send?phone=994509994700";

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ilə yazın"
      className="fixed bottom-5 right-5 z-100 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] md:bottom-8 md:right-8"
    >
      <FaWhatsapp className="size-8" aria-hidden />
    </a>
  );
}
