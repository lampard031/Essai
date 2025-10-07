import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ChevronLeft, ChevronRight, Trophy, Calendar, DollarSign } from 'lucide-react';
import { Button } from './ui/button';
import { mockData } from '../mockData';
import { useLanguage } from '../context/LanguageContext';

const WinnersCarousel = () => {
  const { t, language } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const winners = mockData.weeklyWinners;

  useEffect(() => {
    if (!isAutoPlay) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % winners.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isAutoPlay, winners.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % winners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + winners.length) % winners.length);
  };

  const formatAmount = (amount) => {
    const locale = language === 'en' ? 'en-CA' : 'fr-CA';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const locale = language === 'en' ? 'en-CA' : 'fr-CA';
    return new Date(dateString).toLocaleDateString(locale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <section id="winners" className="py-20 bg-gradient-to-br from-black via-red-950/30 to-black">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-yellow-400 via-yellow-500 to-red-500 text-transparent bg-clip-text mb-6">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight drop-shadow-2xl">
              {t('winners.badge')}
            </h2>
          </div>
          <div className="mb-6">
            <span className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
              {t('winners.title')}
            </span>
          </div>
          <p className="text-xl text-white/90 max-w-3xl mx-auto font-medium">
            {t('winners.description')}
          </p>
        </div>

        {/* Winners Container */}
        <div className="relative max-w-6xl mx-auto">
          {/* Desktop: Vertical Grid Layout */}
          <div className="hidden lg:block">
            <div className="space-y-6">
              {winners.map((winner, index) => (
                <Card key={winner.id} className="bg-gradient-to-br from-black via-gray-900/90 to-black backdrop-blur-sm border-2 border-yellow-500/30 hover:border-yellow-400/60 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-yellow-500/20">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-6">
                      {/* Winner Photo */}
                      <div className="relative">
                        <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-gradient-to-br from-yellow-400 via-yellow-500 to-red-500 shadow-xl shadow-yellow-500/25">
                          <img 
                            src={winner.photo} 
                            alt={winner.name}
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                          />
                        </div>
                        <div className="absolute -top-2 -right-2 bg-yellow-400 rounded-full p-1 shadow-lg">
                          <Trophy className="h-4 w-4 text-black" />
                        </div>
                      </div>

                      {/* Winner Info */}
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-white mb-1">{winner.name}</h3>
                        <div className="flex items-center gap-4 mb-2">
                          <div className="flex items-center gap-1">
                            <Trophy className="h-4 w-4 text-red-400" />
                            <span className="text-white/80 font-medium">{winner.game}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4 text-yellow-400" />
                            <span className="text-white/60">{formatDate(winner.date)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Amount Display */}
                      <div className="text-right">
                        <div className="bg-gradient-to-br from-yellow-500/20 via-yellow-400/10 to-red-500/20 rounded-xl p-4 border-2 border-yellow-500/40 shadow-lg backdrop-blur-sm">
                          <p className="text-xs text-yellow-300 font-bold mb-1 tracking-wide">💰 GAINS 💰</p>
                          <p className="text-2xl font-black text-transparent bg-gradient-to-r from-yellow-400 via-yellow-300 to-red-400 bg-clip-text drop-shadow-lg">
                            {formatAmount(winner.amount)}
                          </p>
                          <div className="mt-2 flex justify-center">
                            <div className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                              JACKPOT!
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Mobile: Horizontal Carousel */}
          <div className="lg:hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              onMouseEnter={() => setIsAutoPlay(false)}
              onMouseLeave={() => setIsAutoPlay(true)}
            >
              {winners.map((winner, index) => (
                <div key={winner.id} className="w-full flex-shrink-0 px-4">
                  <Card className="bg-gradient-to-br from-black via-gray-900/90 to-black backdrop-blur-sm border-2 border-yellow-500/30 hover:border-yellow-400/60 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-yellow-500/20">
                    <CardContent className="p-8">
                      <div className="flex flex-col items-center gap-6 text-center">
                        {/* Winner Photo */}
                        <div className="relative">
                          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gradient-to-br from-yellow-400 via-yellow-500 to-red-500 shadow-2xl shadow-yellow-500/25">
                            <img 
                              src={winner.photo} 
                              alt={winner.name}
                              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                            />
                          </div>
                          <div className="absolute -top-3 -right-3 bg-yellow-400 rounded-full p-2 shadow-lg">
                            <Trophy className="h-6 w-6 text-black" />
                          </div>
                        </div>

                        {/* Winner Info */}
                        <div className="flex-1">
                          <h3 className="text-3xl font-bold text-white mb-2">{winner.name}</h3>
                          <div className="flex items-center justify-center gap-2 mb-4">
                            <DollarSign className="h-6 w-6 text-yellow-400" />
                            <span className="text-2xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text">
                              {formatAmount(winner.amount)}
                            </span>
                          </div>
                          
                          <div className="space-y-3">
                            <div className="flex items-center justify-center gap-2 text-white/80">
                              <Trophy className="h-5 w-5 text-red-400" />
                              <span className="font-medium">{winner.game}</span>
                            </div>
                            
                            <div className="flex items-center justify-center gap-2 text-white/60">
                              <Calendar className="h-5 w-5 text-yellow-400" />
                              <span>{formatDate(winner.date)}</span>
                            </div>
                          </div>
                        </div>

                        {/* Amount Display */}
                        <div className="text-center">
                          <div className="bg-gradient-to-br from-yellow-500/20 via-yellow-400/10 to-red-500/20 rounded-2xl p-6 border-2 border-yellow-500/40 shadow-lg backdrop-blur-sm">
                            <p className="text-sm text-yellow-300 font-bold mb-2 tracking-wide">💰 GAINS 💰</p>
                            <p className="text-3xl md:text-4xl font-black text-transparent bg-gradient-to-r from-yellow-400 via-yellow-300 to-red-400 bg-clip-text drop-shadow-lg">
                              {formatAmount(winner.amount)}
                            </p>
                            <div className="mt-3 flex justify-center">
                              <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                                JACKPOT!
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>

            {/* Navigation Arrows - Mobile Only */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 border-yellow-400/50 text-yellow-400 hover:bg-yellow-400 hover:text-black backdrop-blur-sm rounded-full transition-all duration-300"
              onClick={prevSlide}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 border-yellow-400/50 text-yellow-400 hover:bg-yellow-400 hover:text-black backdrop-blur-sm rounded-full transition-all duration-300"
              onClick={nextSlide}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            {/* Dots Indicator - Mobile Only */}
            <div className="flex justify-center mt-8 space-x-3">
              {winners.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-gradient-to-r from-yellow-400 to-red-500 w-8' 
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section Améliorée */}
        <div className="text-center mt-20">
          <div className="mb-8">
            <p className="text-2xl md:text-3xl text-white font-bold mb-4 drop-shadow-lg">
              Vous pourriez être le prochain grand gagnant!
            </p>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Rejoignez nos tables et machines à sous pour votre chance de remporter le jackpot
            </p>
          </div>
          <Button 
            size="lg"
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-black text-xl px-12 py-6 rounded-xl shadow-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-red-600/25 border-2 border-red-500/50"
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            🎰 TENTEZ VOTRE CHANCE MAINTENANT 🎰
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WinnersCarousel;