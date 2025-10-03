import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu, Phone, MapPin } from 'lucide-react';
import { mockData } from '../mockData';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from './LanguageSelector';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navigation = [
    { id: 'accueil', label: t('nav.home'), href: '#hero' },
    { id: 'gagnants', label: t('nav.winners'), href: '#winners' },
    { id: 'services', label: t('nav.services'), href: '#services' },
    { id: 'contact', label: t('nav.contact'), href: '#contact' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/95 backdrop-blur-md shadow-2xl' : 'bg-black/80'
    }`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src="https://customer-assets.emergentagent.com/job_bfcf573f-3f35-45ed-8482-517185aee71f/artifacts/89y4fcq0_Untitled%20design%20%281%29.png" 
              alt="TRIPLE 7 Casino" 
              className="h-12 w-auto"
            />
            <div className="hidden md:block">
              <h1 className="text-2xl font-bold text-transparent bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-600 bg-clip-text">
                TRIPLE 7
              </h1>
              <p className="text-xs text-yellow-300/80">Casino • Oka, Québec</p>
            </div>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.href)}
                className="text-white/90 hover:text-yellow-400 transition-colors duration-300 font-medium relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-red-500 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* Contact Info, Language Selector & CTA Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <LanguageSelector />
            <div className="flex items-center space-x-2 text-sm text-white/80">
              <Phone className="h-4 w-4 text-yellow-400" />
              <span>{mockData.casinoInfo.phone}</span>
            </div>
            <Button 
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold px-6 py-2 rounded-full shadow-lg hover:shadow-red-500/25 transition-all duration-300 transform hover:scale-105"
              onClick={() => scrollToSection('#contact')}
            >
              {t('nav.reserve')}
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-black/95 backdrop-blur-md border-red-600/20">
              <div className="flex flex-col space-y-6 mt-8">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text mb-2">
                    TRIPLE 7
                  </h2>
                  <p className="text-yellow-300/80">Casino • Oka, Québec</p>
                </div>

                {/* Language Selector Mobile */}
                <div className="flex justify-center">
                  <LanguageSelector />
                </div>
                
                <nav className="flex flex-col space-y-4">
                  {navigation.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.href)}
                      className="text-left text-white/90 hover:text-yellow-400 transition-colors duration-300 font-medium py-2 px-4 rounded-lg hover:bg-white/5"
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
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-3 rounded-full shadow-lg"
                    onClick={() => scrollToSection('#contact')}
                  >
                    {t('nav.reserve')}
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