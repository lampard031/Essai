import React, { useState } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu, MapPin, Phone } from 'lucide-react';
import { mockData } from '../mockData';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from './LanguageSelector';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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
    { id: 'accueil', label: t('nav.home'), href: '#hero' },
    { id: 'gagnants', label: t('nav.winners'), href: '#winners' },
    { id: 'services', label: t('nav.services'), href: '#services' },
    { id: 'contact', label: t('nav.contact'), href: '#contact' }
  ];

  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-end space-x-3">
          {/* Bouton Localisation */}
          <Button 
            variant="outline"
            size="icon"
            className="w-12 h-12 bg-black/50 backdrop-blur-sm border-white/20 text-white hover:bg-white/10 hover:border-yellow-400/50 transition-all duration-300 rounded-lg"
            onClick={openLocation}
          >
            <MapPin className="h-5 w-5" />
          </Button>

          {/* Bouton Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button 
                variant="outline"
                size="icon"
                className="w-12 h-12 bg-black/50 backdrop-blur-sm border-white/20 text-white hover:bg-white/10 hover:border-yellow-400/50 transition-all duration-300 rounded-lg"
              >
                <Menu className="h-5 w-5" />
              </Button>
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
                  <h2 className="text-2xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text mb-2">
                    TRIPLE 7
                  </h2>
                  <p className="text-yellow-300/80">Casino • Oka, Québec</p>
                </div>

                {/* Sélecteur de langue dans le menu */}
                <div className="flex justify-center">
                  <LanguageSelector />
                </div>
                
                {/* Navigation */}
                <nav className="flex flex-col space-y-4">
                  {navigation.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.href)}
                      className="text-left text-white/90 hover:text-yellow-400 transition-colors duration-300 font-medium py-3 px-4 rounded-lg hover:bg-white/5 border-b border-white/10 last:border-b-0"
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
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-3 rounded-full shadow-lg mb-4"
                    onClick={() => scrollToSection('#contact')}
                  >
                    {t('nav.reserve')}
                  </Button>
                  <Button 
                    variant="outline"
                    className="w-full border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-semibold py-3 rounded-full backdrop-blur-sm"
                    onClick={openLocation}
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    Localisation
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;