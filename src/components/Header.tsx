import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import maishaLogo from "@/assets/maisha-logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="bg-card/95 backdrop-blur-md shadow-[var(--shadow-card)] sticky top-0 z-40 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover-lift">
            <img 
              src={maishaLogo} 
              alt="Maisha Mabati Logo" 
              className="w-10 h-10 md:w-12 md:h-12 object-contain"
            />
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-bold text-foreground">Maisha</span>
              <span className="text-sm text-muted-foreground -mt-1">Mabati</span>
            </div>
          </Link>

          {/* Phone Number - Always visible on mobile */}
          <div className="md:hidden flex items-center">
            <a 
              href="tel:+254751193301" 
              className="flex items-center gap-2 bg-accent text-accent-foreground px-3 py-2 rounded-lg font-medium hover-glow"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">Call Now</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-foreground hover:text-primary transition-colors font-medium">
              Home
            </Link>
            <Link to="/products" className="text-foreground hover:text-primary transition-colors font-medium">
              Products
            </Link>
            <Link to="/about" className="text-foreground hover:text-primary transition-colors font-medium">
              About Us
            </Link>
            <Link to="/contact" className="text-foreground hover:text-primary transition-colors font-medium">
              Contact
            </Link>
          </nav>

          {/* Desktop Phone & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="tel:+254751193301" 
              className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">+254751193301</span>
            </a>
            <a
              href="https://wa.me/254751193301"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              Get Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-card shadow-[var(--shadow-hover)] border-b border-border">
            <nav className="flex flex-col py-4 px-4 space-y-3">
              <Link 
                to="/" 
                className="text-foreground hover:text-primary transition-colors font-medium py-2"
                onClick={toggleMenu}
              >
                Home
              </Link>
              <Link 
                to="/products" 
                className="text-foreground hover:text-primary transition-colors font-medium py-2"
                onClick={toggleMenu}
              >
                Products
              </Link>
              <Link 
                to="/about" 
                className="text-foreground hover:text-primary transition-colors font-medium py-2"
                onClick={toggleMenu}
              >
                About Us
              </Link>
              <Link 
                to="/contact" 
                className="text-foreground hover:text-primary transition-colors font-medium py-2"
                onClick={toggleMenu}
              >
                Contact
              </Link>
              <div className="pt-4 border-t border-border">
                <a
                  href="https://wa.me/254751193301"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full justify-center"
                  onClick={toggleMenu}
                >
                  Get Quote via WhatsApp
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;