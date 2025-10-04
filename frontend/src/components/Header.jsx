import React, { useState } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu, MapPin, Phone, ArrowRight } from 'lucide-react';
import { mockData } from '../mockData';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from './LanguageSelector';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { t } = useLanguage();

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const openLocation = () => {
    window.open('https://maps.app.goo.gl/vyW424Y7rv1wbiaU7', '_blank');
  };

  const navigation = [
    { 
      id: 'play', 
      label: 'Play',
      hasDropdown: true,
      items: [
        { label: 'Gaming Machine Promotions', href: '#gaming-machines' },
        { label: 'Poker Promotions', href: '#poker' },
        { label: 'Recent Jackpots', href: '#winners' },
        { label: 'Hockey Night', href: '#hockey' }
      ]
    },
    { 
      id: 'restaurant', 
      label: 'Restaurant',
      hasDropdown: true,
      items: [
        { label: 'Menu', href: '#menu' },
        { label: 'Reservation', href: '#contact' }
      ]
    },
    { 
      id: 'entertainment', 
      label: 'Entertainment',
      hasDropdown: true,
      items: [
        { label: 'Live Events', href: '#events' },
        { label: 'Shows', href: '#shows' }
      ]
    },
    { 
      id: 'promotions', 
      label: 'Promotions',
      hasDropdown: true,
      items: [
        { label: 'Current Promotions', href: '#promotions' },
        { label: 'Upcoming Events', href: '#events' }
      ]
    },
    { 
      id: 'contact', 
      label: 'Contact',
      hasDropdown: false,
      href: '#contact'
    }
  ];

  return (
    <>
    {/* Header supprimé - boutons flottants seulement */}
    
    {/* Boutons flottants pour mobile seulement */}
    <div className="lg:hidden flex items-center justify-end fixed top-4 right-4 z-50 space-x-4">
      {/* Bouton Visite avec icône maps */}
      <div 
        className="flex flex-col items-center cursor-pointer group"
        onClick={openLocation}
      >
        <div className="w-12 h-12 bg-black/70 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-black/80 transition-all duration-300 border border-white/10">
          <MapPin className="h-5 w-5 text-white" strokeWidth={2} />
        </div>
        <span className="text-xs text-white mt-1 font-medium">Visite</span>
      </div>

      {/* Bouton Menu avec 3 lignes */}
      <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        <SheetTrigger asChild>
          <div className="flex flex-col items-center cursor-pointer group">
            <div className="w-12 h-12 bg-black/70 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-black/80 transition-all duration-300 border border-white/10">
              <Menu className="h-5 w-5 text-white" strokeWidth={2} />
            </div>
            <span className="text-xs text-white mt-1 font-medium">Menu</span>
          </div>
        </SheetTrigger>
        <SheetContent side="right" className="w-80 bg-black/95 backdrop-blur-md border-red-600/20">
          <div className="flex flex-col space-y-6 mt-8">
            {/* Logo dans le menu */}
            <div className="text-center">
              <img 
                src="https://customer-assets.emergentagent.com/job_bfcf573f-3f35-45ed-8482-517185aee71f/artifacts/89y4fcq0_Untitled%20design%20%281%29.png" 
                alt="TRIPLE 7 Casino" 
                className="h-16 w-auto mx-auto mb-4"
              />
              <p className="text-yellow-300/80">Casino • Oka, Québec</p>
            </div>

            {/* Sélecteur de langue dans le menu */}
            <div className="flex justify-center">
              <LanguageSelector />
            </div>
            
            {/* Navigation Mobile Simplifiée */}
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.href) {
                      scrollToSection(item.href);
                    } else if (item.items && item.items[0]) {
                      // Si pas de href direct, utiliser le premier sous-élément
                      scrollToSection(item.items[0].href);
                    }
                  }}
                  className="w-full text-left text-white/90 hover:text-yellow-400 transition-colors duration-300 font-medium py-4 px-4 rounded-sm hover:bg-white/5 border-b border-white/10 last:border-b-0 text-lg"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="border-t border-white/10 pt-6">
              <div className="flex items-center space-x-2 text-sm text-white/80 mb-4">
                <Phone className="h-4 w-4 text-yellow-400" />
                <span>{mockData.casinoInfo.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-white/80 mb-6">
                <MapPin className="h-4 w-4 text-yellow-400" />
                <span>Oka, Québec</span>
              </div>
              <Button 
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-sm shadow-lg mb-4"
                onClick={() => scrollToSection('#contact')}
              >
                {t('nav.reserve')}
              </Button>
              <Button 
                variant="outline"
                className="w-full border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-semibold py-3 rounded-sm backdrop-blur-sm"
                onClick={openLocation}
              >
                <MapPin className="h-4 w-4 mr-2" />
                Visite
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
    </>
  );
};

export default Header;