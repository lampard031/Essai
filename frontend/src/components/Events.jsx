import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, Clock, Trophy, MapPin, ArrowLeft, ArrowRight, X, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Events = () => {
  const [currentEventIndex, setCurrentEventIndex] = useState(0);
  const [showEventModal, setShowEventModal] = useState(false);
  const { t } = useLanguage();

  const events = [
    {
      id: 1,
      title: "Fall Into Freeplay",
      date: "1 Sept - 7 Nov",
      time: "13h, 15h, 17h, 19h",
      description: "Gagnez jusqu'à 20 000$ en crédits-jeu gratuits",
      prize: "20 000$",
      details: "4 gagnants par jour • 100$ chacun • Du lundi au vendredi",
      image: "https://customer-assets.emergentagent.com/job_casino-oka-1/artifacts/wm1rqd68_WhatsApp%20Image%202025-09-21%20at%2011.47.47.jpeg",
      status: "En cours"
    },
    {
      id: 2,
      title: "Match Play",
      date: "Tous les jours",
      time: "9h - 11h",
      description: "Votre mise de 25$ devient 50$",
      prize: "Double Mise",
      details: "Les machines les plus payantes en ville • Offre quotidienne",
      image: "https://customer-assets.emergentagent.com/job_casino-oka-1/artifacts/sfxndpe3_WhatsApp%20Image%202025-09-21%20at%2011.47.48%20%282%29.jpeg",
      status: "Actif"
    },
    {
      id: 3,
      title: "Action de Grâce",
      date: "Dimanche 12 Oct",
      time: "11h - 20h",
      description: "250$ à chaque heure + Brunch de dinde délicieux",
      prize: "250$/heure",
      details: "Brunch 9h-15h pour 30$ • Prix horaires garantis",
      image: "https://customer-assets.emergentagent.com/job_casino-oka-1/artifacts/8vcup4uf_WhatsApp%20Image%202025-09-21%20at%2011.47.48%20%284%29.jpeg",
      status: "À venir"
    }
  ];

  const nextEvent = () => {
    setCurrentEventIndex((prev) => (prev + 1) % events.length);
  };

  const prevEvent = () => {
    setCurrentEventIndex((prev) => (prev - 1 + events.length) % events.length);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'En cours':
        return 'bg-green-600';
      case 'Actif':
        return 'bg-blue-600';
      case 'À venir':
        return 'bg-orange-600';
      default:
        return 'bg-gray-600';
    }
  };

  const getTranslatedStatus = (status) => {
    switch (status) {
      case 'En cours':
        return t('events.status.ongoing');
      case 'Actif':
        return t('events.status.active');
      case 'À venir':
        return t('events.status.upcoming');
      default:
        return status;
    }
  };

  const currentEvent = events[currentEventIndex];

  return (
    <section id="events" className="py-8 lg:py-20 bg-gradient-to-br from-black via-gray-900 to-black relative">
      <div className="container mx-auto px-4">
        
        {/* Section Header Spectaculaire */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-yellow-400 via-yellow-500 to-red-500 text-transparent bg-clip-text mb-6">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight drop-shadow-2xl">
              🎉 {t('events.badge')} 🎉
            </h2>
          </div>
          <div className="mb-6">
            <span className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
              {t('events.title')}
            </span>
          </div>
          <div className="h-2 w-40 bg-gradient-to-r from-yellow-400 to-red-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl md:text-2xl text-white font-bold max-w-4xl mx-auto drop-shadow-lg">
            {t('events.description')}
          </p>
        </div>

        {/* Event Carousel */}
        <div className="relative max-w-6xl mx-auto">
          
          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mb-8">
            <Button
              onClick={prevEvent}
              className="bg-black/60 hover:bg-black/80 text-white border-2 border-yellow-500/40 hover:border-yellow-400 transition-all duration-300 p-3 rounded-full"
            >
              <ArrowLeft className="h-6 w-6" />
            </Button>
            
            <div className="text-center">
              <Badge className={`${getStatusColor(currentEvent.status)} text-white font-bold px-4 py-2 text-lg`}>
                {getTranslatedStatus(currentEvent.status)}
              </Badge>
            </div>
            
            <Button
              onClick={nextEvent}
              className="bg-black/60 hover:bg-black/80 text-white border-2 border-yellow-500/40 hover:border-yellow-400 transition-all duration-300 p-3 rounded-full"
            >
              <ArrowRight className="h-6 w-6" />
            </Button>
          </div>

          {/* Event Card */}
          <Card className="bg-gradient-to-br from-black via-gray-900/90 to-black backdrop-blur-sm border-2 border-yellow-500/30 hover:border-yellow-400/60 transition-all duration-500 shadow-2xl hover:shadow-yellow-500/20">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 gap-0">
                
                {/* Event Image avec hover */}
                <div className="relative h-96 md:h-[600px] overflow-hidden rounded-l-xl cursor-pointer group"
                     onClick={() => setShowEventModal(true)}>
                  <img 
                    src={currentEvent.image}
                    alt={currentEvent.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition-all duration-300"></div>
                  
                  {/* Hover overlay avec "Détails" */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-black/80 backdrop-blur-sm text-white px-6 py-3 rounded-xl border-2 border-yellow-400">
                      <Info className="h-5 w-5 inline-block mr-2" />
                      <span className="font-black text-lg">{t('events.details')}</span>
                    </div>
                  </div>
                  
                  {/* Prize Badge */}
                  <div className="absolute top-4 right-4 bg-yellow-400 text-black font-black px-4 py-2 rounded-full border-2 border-yellow-300">
                    <Trophy className="h-5 w-5 inline-block mr-2" />
                    {currentEvent.prize}
                  </div>
                </div>

                {/* Event Info */}
                <div className="p-8 flex flex-col justify-center">
                  <div className="mb-6">
                    <h3 className="text-3xl md:text-4xl font-black text-white mb-4 drop-shadow-lg">
                      🎰 {currentEvent.title}
                    </h3>
                    <p className="text-lg text-white/90 font-medium mb-6">
                      {currentEvent.description}
                    </p>
                  </div>

                  {/* Event Details */}
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center space-x-3 text-white/80">
                      <Calendar className="h-5 w-5 text-yellow-400" />
                      <span className="font-medium">{currentEvent.date}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-white/80">
                      <Clock className="h-5 w-5 text-yellow-400" />
                      <span className="font-medium">{currentEvent.time}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-white/80">
                      <MapPin className="h-5 w-5 text-yellow-400" />
                      <span className="font-medium">Casino TRIPLE 7, Oka</span>
                    </div>
                  </div>

                  {/* Additional Details */}
                  <div className="bg-gradient-to-r from-red-500/20 to-yellow-500/20 rounded-lg p-4 border border-yellow-500/30 mb-6">
                    <p className="text-white font-medium text-sm">
                      ℹ️ {currentEvent.details}
                    </p>
                  </div>

                  {/* CTA Button */}
                  <Button 
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-black text-lg px-8 py-4 rounded-xl shadow-2xl transition-all duration-300 transform hover:scale-105"
                    onClick={() => {
                      const element = document.querySelector('#contact');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    🎉 PARTICIPER MAINTENANT 🎉
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Event Indicators */}
          <div className="flex justify-center mt-8 space-x-3">
            {events.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentEventIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentEventIndex 
                    ? 'bg-yellow-400 scale-125' 
                    : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Modal Pop-up pour l'image complète */}
        {showEventModal && (
          <div 
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowEventModal(false)}
          >
            <div className="relative max-w-4xl w-full max-h-[90vh] overflow-hidden">
              {/* Bouton fermer */}
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowEventModal(false);
                }}
                className="absolute top-4 right-4 z-10 bg-red-600/80 hover:bg-red-600 text-white border-0 rounded-full p-3 shadow-2xl"
              >
                <X className="h-6 w-6" />
              </Button>

              {/* Image complète */}
              <div className="relative">
                <img 
                  src={currentEvent.image}
                  alt={`${currentEvent.title} - Image complète`}
                  className="w-full h-auto max-h-[85vh] object-contain rounded-xl shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                />
                
                {/* Overlay avec infos de l'événement */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 rounded-b-xl">
                  <h3 className="text-2xl font-black text-white mb-2 drop-shadow-lg">
                    🎰 {currentEvent.title}
                  </h3>
                  <p className="text-lg text-white/90 font-medium mb-3">
                    {currentEvent.description}
                  </p>
                  <div className="flex items-center space-x-4 text-white/80">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-yellow-400" />
                      <span className="font-medium">{currentEvent.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-yellow-400" />
                      <span className="font-medium">{currentEvent.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Events;