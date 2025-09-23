import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Gamepad2, 
  Spade, 
  Utensils, 
  Music, 
  Calendar, 
  Crown,
  Phone,
  Mail,
  Clock,
  Star,
  ArrowRight
} from 'lucide-react';
import { mockData } from '../mockData';

const Services = () => {
  const [hoveredService, setHoveredService] = useState(null);

  const getIcon = (iconName) => {
    const icons = {
      Gamepad2: Gamepad2,
      Spade: Spade,
      Utensils: Utensils,
      Music: Music,
      Calendar: Calendar,
      Crown: Crown
    };
    const IconComponent = icons[iconName];
    return IconComponent ? <IconComponent className="h-8 w-8" /> : <Gamepad2 className="h-8 w-8" />;
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-black via-red-950/20 to-black">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-red-500 to-yellow-500 text-black font-bold px-6 py-2 text-sm rounded-full">
            NOS SERVICES
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-transparent bg-gradient-to-r from-red-500 via-yellow-500 to-red-600 bg-clip-text">
              Expérience Premium
            </span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Découvrez nos services exceptionnels alliant jeu, gastronomie et divertissement 
            dans un environnement luxueux et accueillant
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {mockData.services.map((service) => (
            <Card 
              key={service.id}
              className={`group bg-gradient-to-br from-black/80 via-red-950/30 to-black/80 backdrop-blur-sm border transition-all duration-500 cursor-pointer transform hover:scale-105 ${
                hoveredService === service.id 
                  ? 'border-yellow-400/60 shadow-2xl shadow-yellow-500/20' 
                  : 'border-red-500/20 hover:border-red-400/40'
              }`}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
            >
              <CardHeader className="relative">
                {/* Service Image */}
                <div className="relative h-48 rounded-lg overflow-hidden mb-4">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-4 right-4 p-3 bg-black/60 backdrop-blur-sm rounded-full border border-yellow-400/30">
                    <div className="text-yellow-400">
                      {getIcon(service.icon)}
                    </div>
                  </div>
                </div>

                {/* Title */}
                <CardTitle className="text-2xl text-white mb-2 group-hover:text-yellow-400 transition-colors duration-300">
                  {service.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Description */}
                <p className="text-white/80 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  <h4 className="text-yellow-400 font-semibold text-sm uppercase tracking-wide">
                    Caractéristiques
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-yellow-400 flex-shrink-0" />
                        <span className="text-white/70 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-4">
                  <Button 
                    className="w-full bg-gradient-to-r from-red-600/80 to-red-700/80 hover:from-red-600 hover:to-red-700 text-white font-semibold py-2 rounded-lg transition-all duration-300 group-hover:shadow-lg group-hover:shadow-red-500/25"
                    onClick={scrollToContact}
                  >
                    <span>Réserver</span>
                    <ArrowRight className="h-4 w-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Opening Hours Section */}
        <div className="bg-gradient-to-r from-black/60 via-red-950/40 to-black/60 backdrop-blur-sm rounded-2xl p-8 border border-yellow-400/20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Hours Info */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Clock className="h-8 w-8 text-yellow-400" />
                <h3 className="text-2xl font-bold text-white">Heures d'Ouverture</h3>
              </div>
              
              <div className="space-y-3">
                {Object.entries(mockData.openingHours).map(([day, hours]) => (
                  <div key={day} className="flex justify-between items-center py-2 border-b border-white/10 last:border-b-0">
                    <span className="text-white/80 capitalize font-medium">{day}</span>
                    <span className="text-yellow-400 font-semibold">{hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">Contact & Réservation</h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-red-600/20 rounded-full">
                    <Phone className="h-6 w-6 text-red-400" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Téléphone</p>
                    <p className="text-white font-semibold text-lg">{mockData.casinoInfo.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-yellow-600/20 rounded-full">
                    <Mail className="h-6 w-6 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Email</p>
                    <p className="text-white font-semibold">{mockData.casinoInfo.email}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button 
                  className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 rounded-full shadow-lg"
                  onClick={scrollToContact}
                >
                  <Phone className="h-5 w-5 mr-2" />
                  Réserver
                </Button>
                <Button 
                  variant="outline"
                  className="flex-1 border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-bold py-3 rounded-full backdrop-blur-sm"
                  onClick={scrollToContact}
                >
                  <Mail className="h-5 w-5 mr-2" />
                  Contact
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;