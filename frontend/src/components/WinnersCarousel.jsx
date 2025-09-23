import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ChevronLeft, ChevronRight, Trophy, Calendar, DollarSign } from 'lucide-react';
import { Button } from './ui/button';
import { mockData } from '../mockData';

const WinnersCarousel = () => {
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
    return new Intl.NumberFormat('fr-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-CA', {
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
          <Badge className="mb-4 bg-gradient-to-r from-yellow-500 to-red-500 text-black font-bold px-6 py-2 text-sm rounded-full">
            GAGNANTS DE LA SEMAINE
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-transparent bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-600 bg-clip-text">
              Nos Champions
            </span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Découvrez nos derniers grands gagnants et rejoignez-les à nos tables de jeu exceptionnelles
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-6xl mx-auto">
          {/* Main Carousel */}
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
          >
            {winners.map((winner, index) => (
              <div key={winner.id} className="w-full flex-shrink-0 px-4">
                <Card className="bg-gradient-to-br from-black/80 via-red-950/40 to-black/80 backdrop-blur-sm border border-yellow-500/20 hover:border-yellow-400/40 transition-all duration-300 transform hover:scale-105 shadow-2xl">
                  <CardContent className="p-8">
                    <div className="flex flex-col lg:flex-row items-center gap-8">
                      {/* Winner Photo */}
                      <div className="relative">
                        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gradient-to-br from-yellow-400 to-red-500 shadow-2xl">
                          <img 
                            src={winner.photo} 
                            alt={winner.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="absolute -top-2 -right-2">
                          <Trophy className="h-8 w-8 text-yellow-400 drop-shadow-lg" />
                        </div>
                      </div>

                      {/* Winner Info */}
                      <div className="flex-1 text-center lg:text-left">
                        <h3 className="text-3xl font-bold text-white mb-2">{winner.name}</h3>
                        <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
                          <DollarSign className="h-6 w-6 text-yellow-400" />
                          <span className="text-2xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text">
                            {formatAmount(winner.amount)}
                          </span>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex items-center justify-center lg:justify-start gap-2 text-white/80">
                            <Trophy className="h-5 w-5 text-red-400" />
                            <span className="font-medium">{winner.game}</span>
                          </div>
                          
                          <div className="flex items-center justify-center lg:justify-start gap-2 text-white/60">
                            <Calendar className="h-5 w-5 text-yellow-400" />
                            <span>{formatDate(winner.date)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Amount Display */}
                      <div className="text-center">
                        <div className="bg-gradient-to-r from-yellow-500/20 to-red-500/20 rounded-2xl p-6 border border-yellow-400/30">
                          <p className="text-sm text-yellow-300/80 font-medium mb-2">GAINS</p>
                          <p className="text-4xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text">
                            {formatAmount(winner.amount)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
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

          {/* Dots Indicator */}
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

        {/* CTA Section */}
        <div className="text-center mt-16">
          <p className="text-xl text-white/80 mb-6">Vous pourriez être le prochain grand gagnant!</p>
          <Button 
            size="lg"
            className="bg-gradient-to-r from-yellow-500 to-red-600 hover:from-yellow-600 hover:to-red-700 text-black font-bold px-8 py-4 rounded-full shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300 transform hover:scale-105"
          >
            Tentez Votre Chance
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WinnersCarousel;