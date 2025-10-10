import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Heart,
  ExternalLink
} from 'lucide-react';
import { Button } from './ui/button';
import { mockData } from '../mockData';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openGoogleMaps = () => {
    window.open(mockData.casinoInfo.googleMapsUrl, '_blank');
  };

  return (
    <footer className="bg-gradient-to-t from-black via-black/90 to-gray-900 border-t border-red-500/20">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-16">
          {/* Casino Info */}
          <div className="space-y-6">
            <div>
              <img 
                src="https://customer-assets.emergentagent.com/job_bfcf573f-3f35-45ed-8482-517185aee71f/artifacts/89y4fcq0_Untitled%20design%20%281%29.png" 
                alt="TRIPLE 7 Casino" 
                className="h-16 w-auto mb-4"
              />
              <h3 className="text-2xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text mb-2">
                TRIPLE 7
              </h3>
              <p className="text-white/70 leading-relaxed">
                {t('footer.description')}
              </p>
            </div>
            
            {/* Social Media */}
            <div>
              <h4 className="text-white font-semibold mb-3">{t('footer.follow')}</h4>
              <div className="flex space-x-3">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 rounded-full border border-blue-500/30"
                  onClick={() => window.open(mockData.casinoInfo.socialMedia.facebook, '_blank')}
                >
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="bg-pink-600/20 hover:bg-pink-600/40 text-pink-400 rounded-full border border-pink-500/30"
                  onClick={() => window.open(mockData.casinoInfo.socialMedia.instagram, '_blank')}
                >
                  <Instagram className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-white">{t('footer.navigation')}</h4>
            <nav className="space-y-3">
              <button
                onClick={() => scrollToSection('#hero')}
                className="block text-white/70 hover:text-yellow-400 transition-colors duration-300 text-left"
              >
                {t('nav.home')}
              </button>
              <button
                onClick={() => scrollToSection('#winners')}
                className="block text-white/70 hover:text-yellow-400 transition-colors duration-300 text-left"
              >
                {t('nav.winners')}
              </button>
              <button
                onClick={() => scrollToSection('#services')}
                className="block text-white/70 hover:text-yellow-400 transition-colors duration-300 text-left"
              >
                {t('nav.services')}
              </button>
              <button
                onClick={() => scrollToSection('#events')}
                className="block text-white/70 hover:text-yellow-400 transition-colors duration-300 text-left"
              >
                {t('nav.events')}
              </button>
              <button
                onClick={() => scrollToSection('#contact')}
                className="block text-white/70 hover:text-yellow-400 transition-colors duration-300 text-left"
              >
                {t('nav.contact')}
              </button>
            </nav>
            
            <div className="pt-4">
              <h5 className="text-white font-semibold mb-3">Services</h5>
              <div className="space-y-2">
                <p className="text-white/60 text-sm">• Machines à Sous</p>
                <p className="text-white/60 text-sm">• Tables de Jeu</p>
                <p className="text-white/60 text-sm">• Restaurant</p>
                <p className="text-white/60 text-sm">• Événements Privés</p>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-white">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-yellow-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white/80 font-medium">{t('footer.address')}</p>
                  <p className="text-white/60 text-sm">{mockData.casinoInfo.address}</p>
                  <Button 
                    variant="link" 
                    className="text-yellow-400 hover:text-yellow-300 p-0 h-auto text-sm mt-1"
                    onClick={openGoogleMaps}
                  >
                    {t('footer.viewMap')}
                    <ExternalLink className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-red-400" />
                <div>
                  <p className="text-white/80 font-medium">{t('footer.phone')}</p>
                  <a 
                    href={`tel:${mockData.casinoInfo.phone}`}
                    className="text-white/60 hover:text-yellow-400 transition-colors duration-300 cursor-pointer"
                  >
                    {mockData.casinoInfo.phone}
                  </a>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-yellow-400" />
                <div>
                  <p className="text-white/80 font-medium">{t('footer.email')}</p>
                  <p className="text-white/60">{mockData.casinoInfo.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <Clock className="h-6 w-6 text-yellow-400" />
              <h4 className="text-xl font-bold text-white">Horaires</h4>
            </div>
            
            <div className="space-y-2">
              {Object.entries(mockData.openingHours).map(([day, hours]) => (
                <div key={day} className="flex justify-between items-center py-1 border-b border-white/10 last:border-b-0">
                  <span className="text-white/80 capitalize text-sm font-medium">{day}</span>
                  <span className="text-yellow-400 text-sm font-semibold">{hours}</span>
                </div>
              ))}
            </div>

            {/* Responsible Gaming */}
            <div className="pt-4 border-t border-white/10">
              <h5 className="text-white font-semibold mb-2 text-sm">{t('footer.responsibleGaming')}</h5>
              <p className="text-white/60 text-xs leading-relaxed">
                {t('footer.responsibleDesc')}
              </p>
              <p className="text-yellow-400 text-xs mt-2">{t('footer.ageRestriction')}</p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4 text-white/60 text-sm">
              <span>© {currentYear} Casino TRIPLE 7. {t('footer.rights')}</span>
            </div>
            
            <div className="flex items-center space-x-1 text-white/60 text-sm">
              <span>{t('footer.madeWith')}</span>
              <Heart className="h-4 w-4 text-red-400 animate-pulse" />
              <span>{t('footer.location')}</span>
            </div>
            
            <div className="flex space-x-6 text-white/60 text-sm">
              <button className="hover:text-yellow-400 transition-colors duration-300">
                {t('footer.terms')}
              </button>
              <button className="hover:text-yellow-400 transition-colors duration-300">
                {t('footer.privacy')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;