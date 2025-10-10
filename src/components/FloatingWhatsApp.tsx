import { MessageCircle } from "lucide-react";

const FloatingWhatsApp = () => {
  const whatsappUrl = "https://wa.me/254751193301?text=Hi! I'd like to know more about your roofing products.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp group"
      title="Chat with us on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
      
      {/* Ripple Effect */}
      <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></div>
      
      {/* Tooltip */}
      <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-card text-foreground px-3 py-2 rounded-lg shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <span className="text-sm font-medium">Chat with us!</span>
        <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-card"></div>
      </div>
    </a>
  );
};

export default FloatingWhatsApp;