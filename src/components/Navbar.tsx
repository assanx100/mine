import React, { useState, useEffect } from 'react';
import { MessageCircle, Menu, X, Shield } from 'lucide-react';

interface NavbarProps {
  onFilterChange?: (filter: 'all' | 'villa' | 'apartment') => void;
  onOpenWhatsAppDirect?: () => void;
  onOpenAdmin?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onFilterChange,
  onOpenWhatsAppDirect,
  onOpenAdmin,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (filter?: 'all' | 'villa' | 'apartment', sectionId?: string) => {
    setMobileMenuOpen(false);
    if (filter && onFilterChange) {
      onFilterChange(filter);
    }
    if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleDirectWhatsApp = () => {
    if (onOpenWhatsAppDirect) {
      onOpenWhatsAppDirect();
    } else {
      const text = encodeURIComponent("Bonjour dariagadir, je souhaite vous contacter pour des informations sur vos villas et appartements.");
      window.open(`https://wa.me/212600000000?text=${text}`, '_blank');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4 transition-all duration-300">
      <div className={`mx-auto max-w-7xl rounded-full px-6 py-3 flex items-center justify-between transition-all duration-300 ${
        isScrolled 
          ? 'bg-dark/80 backdrop-blur-lg border border-white/10 shadow-2xl' 
          : 'bg-black/30 backdrop-blur-md border border-white/15 shadow-lg'
      }`}>
        
        {/* Brand Logo Container with placeholder */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div id="logo-container">
            {/* LOGO SVG HERE */}
            <svg className="w-8 h-8 text-sand fill-current" viewBox="0 0 24 24">
              <path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2zm0 2.84L18.99 11H17v8h-2v-6H9v6H7v-8H5.01L12 4.84z"/>
            </svg>
          </div>
          <span className="font-serif font-bold text-2xl text-white tracking-wide">
            dariagadir<span className="text-sand">.</span>
          </span>
        </div>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-white/90">
          <button 
            onClick={() => handleNavClick('all', 'properties')} 
            className="hover:text-sand transition-colors cursor-pointer"
          >
            Nos Hébergements
          </button>
          <button 
            onClick={() => handleNavClick('villa', 'properties')} 
            className="hover:text-sand transition-colors cursor-pointer"
          >
            Villas
          </button>
          <button 
            onClick={() => handleNavClick('apartment', 'properties')} 
            className="hover:text-sand transition-colors cursor-pointer"
          >
            Appartements
          </button>
          <button 
            onClick={() => handleNavClick(undefined, 'why-us')} 
            className="hover:text-sand transition-colors cursor-pointer"
          >
            Pourquoi Nous
          </button>
        </nav>

        {/* WhatsApp Action Button & Admin Button */}
        <div className="hidden md:flex items-center space-x-3">
          {onOpenAdmin && (
            <button
              onClick={onOpenAdmin}
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-full px-4 py-2.5 flex items-center space-x-1.5 transition-all border border-white/15"
              title="Espace Administration"
            >
              <Shield className="w-3.5 h-3.5 text-sand" />
              <span>Admin</span>
            </button>
          )}

          <button
            onClick={handleDirectWhatsApp}
            className="bg-sand hover:bg-[#d89759] text-black font-semibold rounded-full px-5 py-2.5 flex items-center space-x-2 transition-all duration-300 transform hover:scale-105 shadow-md cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Contact WhatsApp</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 mx-auto max-w-md bg-dark/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-white shadow-2xl flex flex-col space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <button 
            onClick={() => handleNavClick('all', 'properties')} 
            className="text-left text-lg py-2 border-b border-white/10 hover:text-sand"
          >
            Nos Hébergements
          </button>
          <button 
            onClick={() => handleNavClick('villa', 'properties')} 
            className="text-left text-lg py-2 border-b border-white/10 hover:text-sand"
          >
            Villas
          </button>
          <button 
            onClick={() => handleNavClick('apartment', 'properties')} 
            className="text-left text-lg py-2 border-b border-white/10 hover:text-sand"
          >
            Appartements
          </button>
          <button 
            onClick={() => handleNavClick(undefined, 'why-us')} 
            className="text-left text-lg py-2 border-b border-white/10 hover:text-sand"
          >
            Pourquoi Nous
          </button>

          {onOpenAdmin && (
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }} 
              className="text-left text-lg py-2 border-b border-white/10 text-sand flex items-center space-x-2"
            >
              <Shield className="w-5 h-5" />
              <span>Espace Admin</span>
            </button>
          )}

          <button
            onClick={() => { setMobileMenuOpen(false); handleDirectWhatsApp(); }}
            className="w-full bg-sand text-black font-semibold rounded-full py-3 flex items-center justify-center space-x-2 mt-2"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>Contact WhatsApp</span>
          </button>
        </div>
      )}
    </header>
  );
};
