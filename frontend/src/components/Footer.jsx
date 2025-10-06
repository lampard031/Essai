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

const Footer = () => {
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
                L'expérience ultime du jeu au cœur d'Oka, Québec. Machines à sous, tables de jeu, 
                restaurant gastronomique et divertissement de qualité.
              </p>
            </div>
            
            {/* Social Media */}
            <div>
              <h4 className="text-white font-semibold mb-3">Suivez-nous</h4>
              <div className="flex space-x-3">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-full border border-red-500/30"
                >
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="bg-yellow-600/20 hover:bg-yellow-600/40 text-yellow-400 rounded-full border border-yellow-500/30"
                >
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-full border border-red-500/30"
                >
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="bg-yellow-600/20 hover:bg-yellow-600/40 text-yellow-400 rounded-full border border-yellow-500/30"
                >
                  <Youtube className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-white">Navigation</h4>
            <nav className="space-y-3">
              {mockData.navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.href)}
                  className="block text-white/70 hover:text-yellow-400 transition-colors duration-300 text-left"
                >
                  {item.label}
                </button>
              ))}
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
                  <p className="text-white/80 font-medium">Adresse</p>
                  <p className="text-white/60 text-sm">{mockData.casinoInfo.address}</p>
                  <Button 
                    variant="link" 
                    className="text-yellow-400 hover:text-yellow-300 p-0 h-auto text-sm mt-1"
                    onClick={openGoogleMaps}
                  >
                    Voir sur la carte
                    <ExternalLink className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-red-400" />
                <div>
                  <p className="text-white/80 font-medium">Téléphone</p>
                  <p className="text-white/60">{mockData.casinoInfo.phone}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-yellow-400" />
                <div>
                  <p className="text-white/80 font-medium">Email</p>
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
              <h5 className="text-white font-semibold mb-2 text-sm">Jeu Responsable</h5>
              <p className="text-white/60 text-xs leading-relaxed">
                Le jeu doit rester un plaisir. Jouez de manière responsable et dans vos limites.
              </p>
              <p className="text-yellow-400 text-xs mt-2">18+ seulement</p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4 text-white/60 text-sm">
              <span>© {currentYear} Casino TRIPLE 7. Tous droits réservés.</span>
            </div>
            
            <div className="flex items-center space-x-1 text-white/60 text-sm">
              <span>Fait avec</span>
              <Heart className="h-4 w-4 text-red-400 animate-pulse" />
              <span>à Oka, Québec</span>
            </div>
            
            <div className="flex space-x-6 text-white/60 text-sm">
              <button className="hover:text-yellow-400 transition-colors duration-300">
                Conditions d'utilisation
              </button>
              <button className="hover:text-yellow-400 transition-colors duration-300">
                Politique de confidentialité
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;