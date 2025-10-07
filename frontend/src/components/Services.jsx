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
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  Info
} from 'lucide-react';
import { mockData } from '../mockData';

const Services = () => {
  const [hoveredService, setHoveredService] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Images additionnelles pour chaque service
  const serviceImages = {
    1: [
      "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1561133036-6e4ba62b8ef4?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop"
    ],
    2: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop"
    ],
    3: [
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&h=600&fit=crop"
    ],
    4: [
      "https://images.unsplash.com/photo-1574391884720-bbc2f89684df?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1577971132647-f26d8ac5a514?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=800&h=600&fit=crop"
    ]
  };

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

  const openServiceModal = (service) => {
    setSelectedService(service);
    setCurrentImageIndex(0);
  };

  const closeModal = () => {
    setSelectedService(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedService) {
      const images = serviceImages[selectedService.id] || [];
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (selectedService) {
      const images = serviceImages[selectedService.id] || [];
      setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-black via-red-950/20 to-black">
      <div className="container mx-auto px-4">
        {/* Section Header Spectaculaire */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-yellow-400 via-yellow-500 to-red-500 text-transparent bg-clip-text mb-6">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight drop-shadow-2xl">
              🎯 NOS SERVICES 🎯
            </h2>
          </div>
          <div className="mb-6">
            <span className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
              Expérience Premium
            </span>
          </div>
          <div className="h-2 w-40 bg-gradient-to-r from-yellow-400 to-red-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl md:text-2xl text-white font-bold max-w-4xl mx-auto drop-shadow-lg">
            Découvrez nos services exceptionnels alliant jeu, gastronomie et divertissement 
            dans un environnement luxueux et accueillant
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {mockData.services.map((service) => (
            <Card 
              key={service.id}
              className={`group bg-gradient-to-br from-black via-gray-900/90 to-black backdrop-blur-sm border-2 transition-all duration-500 cursor-pointer transform hover:scale-105 ${
                hoveredService === service.id 
                  ? 'border-yellow-400/60 shadow-2xl shadow-yellow-500/25' 
                  : 'border-red-500/30 hover:border-red-500/50'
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
                  <div className="absolute inset-0 bg-black/60"></div>
                  
                  {/* Icon Overlay Amélioré */}
                  <div className="absolute top-4 right-4 p-4 bg-yellow-400 backdrop-blur-sm rounded-full border-2 border-yellow-300 shadow-lg">
                    <div className="text-black">
                      {getIcon(service.icon)}
                    </div>
                  </div>
                </div>

                {/* Title Amélioré */}
                <CardTitle className="text-2xl md:text-3xl font-black text-white mb-3 group-hover:text-yellow-400 transition-colors duration-300 drop-shadow-lg">
                  🎲 {service.title} 🎲
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Description */}
                <p className="text-white/80 leading-relaxed">
                  {service.description}
                </p>

                {/* Features Améliorées */}
                <div className="space-y-3">
                  <h4 className="text-yellow-400 font-black text-base uppercase tracking-wide drop-shadow-lg">
                    ⭐ CARACTÉRISTIQUES ⭐
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    {service.features.map((feature, index) => (
                      <div key={index} className="bg-gradient-to-r from-red-500/20 to-yellow-500/20 rounded-lg p-3 border border-yellow-500/30">
                        <div className="flex items-center space-x-3">
                          <div className="bg-yellow-400 rounded-full p-1">
                            <Star className="h-3 w-3 text-black" />
                          </div>
                          <span className="text-white font-medium text-sm">{feature}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-4">
                  <Button 
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition-all duration-300 group-hover:shadow-lg group-hover:shadow-red-500/25"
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

        {/* Contact CTA Section */}
        <div className="bg-black/60 backdrop-blur-sm rounded-2xl p-8 border border-yellow-500/20 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Prêt à Jouer ?</h3>
          <p className="text-white/80 mb-6 max-w-2xl mx-auto">
            Rejoignez-nous dès aujourd'hui et découvrez pourquoi le Casino TRIPLE 7 est la destination de choix pour le divertissement à Oka.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full"
              onClick={scrollToContact}
            >
              <Phone className="h-5 w-5 mr-2" />
              Réserver Maintenant
            </Button>
            <Button 
              variant="outline"
              className="border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black font-bold py-3 px-8 rounded-full"
              onClick={scrollToContact}
            >
              <Mail className="h-5 w-5 mr-2" />
              Nous Contacter
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;