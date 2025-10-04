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
    <header className="absolute top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-6 py-4">
        
        {/* VERSION DESKTOP - Style Playground avec Mega Menu */}
        <div className="hidden lg:flex items-center justify-between w-full relative">
          {/* Logo à gauche - Plus grand, sans texte */}
          <div className="flex items-center flex-shrink-0">
            <img 
              src="https://customer-assets.emergentagent.com/job_bfcf573f-3f35-45ed-8482-517185aee71f/artifacts/89y4fcq0_Untitled%20design%20%281%29.png" 
              alt="TRIPLE 7 Casino" 
              className="h-20 w-auto"
            />
          </div>

          {/* Navigation principale au centre avec Mega Menu */}
          <div className="flex-1 flex justify-center">
            <nav className="flex items-center space-x-8 bg-black/60 backdrop-blur-sm px-8 py-3 rounded-sm relative">
              {navigation.map((item) => (
                <div key={item.id} className="relative">
                  {item.hasDropdown ? (
                    <div
                      className="relative"
                      onMouseEnter={() => setActiveDropdown(item.id)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      <button className="text-white hover:text-yellow-400 transition-colors duration-300 font-medium text-base tracking-wide flex items-center space-x-2">
                        <span>{item.label}</span>
                        <span className="text-sm">⬇</span>
                      </button>
                      
                      {/* Dropdown Menu */}
                      {activeDropdown === item.id && (
                        <div className="absolute top-full left-0 mt-2 w-64 bg-black/95 backdrop-blur-md border border-white/20 rounded-sm shadow-2xl z-50">
                          <div className="py-2">
                            {item.items.map((subItem, index) => (
                              <button
                                key={index}
                                onClick={() => {
                                  scrollToSection(subItem.href);
                                  setActiveDropdown(null);
                                }}
                                className="w-full text-left px-4 py-3 text-white/90 hover:text-yellow-400 hover:bg-white/5 transition-all duration-300 text-sm font-medium"
                              >
                                {subItem.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <button
                      onClick={() => scrollToSection(item.href)}
                      className="text-white hover:text-yellow-400 transition-colors duration-300 font-medium text-base tracking-wide"
                    >
                      <span>{item.label}</span>
                    </button>
                  )}
                </div>
              ))}
            </nav>
          </div>

          {/* Utilities à droite - Style Playground */}
          <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-sm flex-shrink-0">
            <LanguageSelector />
            <div className="w-px h-6 bg-white/20 mx-2"></div>
            <Button 
              onClick={() => scrollToSection('#contact')}
              className="bg-transparent hover:bg-white/10 text-white text-sm font-medium px-3 py-2 h-auto flex items-center space-x-2 transition-all duration-300"
            >
              <ArrowRight className="h-4 w-4" />
              <span>Réserver</span>
            </Button>
            <Button 
              onClick={openLocation}
              className="bg-transparent hover:bg-white/10 text-white text-sm font-medium px-3 py-2 h-auto flex items-center space-x-2 transition-all duration-300"
            >
              <MapPin className="h-4 w-4" />
              <span>Visite</span>
            </Button>
          </div>
        </div>

        {/* VERSION MOBILE - Menu transparent à droite */}
        <div className="lg:hidden flex items-center justify-between">
          
          {/* Logo seul sur mobile */}
          <div className="flex items-center">
            <img 
              src="https://customer-assets.emergentagent.com/job_bfcf573f-3f35-45ed-8482-517185aee71f/artifacts/89y4fcq0_Untitled%20design%20%281%29.png" 
              alt="TRIPLE 7 Casino" 
              className="h-12 w-auto"
            />
          </div>

          {/* Boutons à droite - Menu et Visite */}
          <div className="flex items-center space-x-3">
            {/* Bouton Visite */}
            <div 
              className="flex flex-col items-center space-y-1 cursor-pointer group"
              onClick={openLocation}
            >
              <div className="w-12 h-12 bg-transparent border border-white/30 rounded-sm flex items-center justify-center group-hover:bg-white/10 transition-all duration-300">
                <MapPin className="h-6 w-6 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xs text-white font-medium tracking-wide">Visite</span>
            </div>

            {/* Bouton Menu transparent */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <div className="flex flex-col items-center space-y-1 cursor-pointer group">
                  <div className="w-12 h-12 bg-transparent border border-white/30 rounded-sm flex items-center justify-center group-hover:bg-white/10 transition-all duration-300">
                    <Menu className="h-6 w-6 text-white" strokeWidth={2.5} />
                  </div>
                  <span className="text-xs text-white font-medium tracking-wide">Menu</span>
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
                  <h2 className="text-2xl font-bold text-white mb-2">
                    TRIPLE 7
                  </h2>
                  <div className="w-16 h-0.5 bg-red-600 mx-auto mb-2"></div>
                  <p className="text-yellow-300/80">Casino • Oka, Québec</p>
                </div>

                {/* Sélecteur de langue dans le menu */}
                <div className="flex justify-center">
                  <LanguageSelector />
                </div>
                
                {/* Navigation */}
                <nav className="flex flex-col space-y-2">
                  {navigation.map((item) => (
                    <div key={item.id} className="border-b border-white/10 last:border-b-0">
                      <button
                        onClick={() => item.href && scrollToSection(item.href)}
                        className="w-full text-left text-white/90 hover:text-yellow-400 transition-colors duration-300 font-medium py-3 px-4 rounded-sm hover:bg-white/5 flex items-center justify-between"
                      >
                        <span className="flex items-center space-x-2">
                          <span>{item.label}</span>
                          {item.hasDropdown && <span className="text-sm">⬇</span>}
                        </span>
                      </button>
                      {item.hasDropdown && (
                        <div className="ml-4 pb-2">
                          {item.items.map((subItem, index) => (
                            <button
                              key={index}
                              onClick={() => scrollToSection(subItem.href)}
                              className="w-full text-left text-white/70 hover:text-yellow-400 transition-colors duration-300 text-sm py-2 px-4 rounded-sm hover:bg-white/5"
                            >
                              {subItem.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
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

          {/* Logo seul sur mobile */}
          <div className="flex items-center">
            <img 
              src="https://customer-assets.emergentagent.com/job_bfcf573f-3f35-45ed-8482-517185aee71f/artifacts/89y4fcq0_Untitled%20design%20%281%29.png" 
              alt="TRIPLE 7 Casino" 
              className="h-12 w-auto"
            />
          </div>

          {/* Bouton Localisation à droite - Style Playground */}
          <div 
            className="flex flex-col items-center space-y-1 cursor-pointer group"
            onClick={openLocation}
          >
            <div className="w-12 h-12 bg-black border border-white/20 rounded-sm flex items-center justify-center group-hover:bg-white/10 transition-all duration-300">
              <MapPin className="h-6 w-6 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xs text-white font-medium tracking-wide">Visite</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;