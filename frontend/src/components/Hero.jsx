import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Play, Pause, Volume2, VolumeX, Calendar, Clock, Trophy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  const { t } = useLanguage();

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          muted={isMuted}
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=1920&h=1080&fit=crop"
        >
          <source src="/casino-video.mp4" type="video/mp4" />
          {/* Fallback background si pas de vidéo */}
          <div className="w-full h-full bg-gradient-to-br from-black via-red-950/50 to-yellow-900/30">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-30"></div>
          </div>
        </video>
        
        {/* Overlay sombre */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        {/* Animated Casino Elements */}
        <div className="absolute inset-0">
          {/* Floating coins */}
          <div className="absolute top-20 left-10 animate-bounce delay-100">
            <div className="w-8 h-8 bg-yellow-500 rounded-full shadow-lg"></div>
          </div>
          <div className="absolute top-40 right-20 animate-bounce delay-300">
            <div className="w-6 h-6 bg-yellow-500 rounded-full shadow-lg"></div>
          </div>
          <div className="absolute bottom-40 left-20 animate-bounce delay-500">
            <div className="w-10 h-10 bg-yellow-500 rounded-full shadow-lg"></div>
          </div>
          
          {/* Glowing orbs */}
          <div className="absolute top-60 right-40 w-16 h-16 bg-red-500/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-60 left-40 w-20 h-20 bg-yellow-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        </div>

        {/* Video Controls */}
        <div className="absolute bottom-8 right-8 flex items-center space-x-3 z-10">
          <Button
            variant="ghost"
            size="icon"
            onClick={togglePlay}
            className="bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm rounded-full"
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-1" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMute}
            className="bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm rounded-full"
          >
            {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 text-center max-w-6xl mx-auto px-4">
        {/* Casino Logo */}
        <div className="mb-8 animate-fade-in-up">
          <img 
            src="https://customer-assets.emergentagent.com/job_bfcf573f-3f35-45ed-8482-517185aee71f/artifacts/89y4fcq0_Untitled%20design%20%281%29.png" 
            alt="TRIPLE 7 Casino" 
            className="h-24 md:h-32 w-auto mx-auto mb-4"
          />
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up delay-200">
          <span className="text-yellow-500">
            TRIPLE 7
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-3xl lg:text-4xl font-bold text-white mb-4 animate-fade-in-up delay-300">
          {t('hero.subtitle')}
        </p>

        {/* Description */}
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto animate-fade-in-up delay-400">
          {t('hero.description')}
        </p>

        {/* Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-fade-in-up delay-500">
          <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-yellow-500/20">
            <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">{t('hero.features.machines')}</h3>
            <p className="text-white/80 text-sm">{t('hero.features.machinesDesc')}</p>
          </div>
          <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-red-500/20">
            <Calendar className="h-8 w-8 text-red-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">{t('hero.features.promotions')}</h3>
            <p className="text-white/80 text-sm">{t('hero.features.promotionsDesc')}</p>
          </div>
          <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border border-yellow-500/20">
            <Clock className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">{t('hero.features.hours')}</h3>
            <p className="text-white/80 text-sm">{t('hero.features.hoursDesc')}</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up delay-600">
          <Button 
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 text-lg"
            onClick={() => scrollToSection('#services')}
          >
            {t('hero.cta.discover')}
          </Button>
          <Button 
            variant="outline"
            size="lg"
            className="border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black font-bold px-8 py-4 rounded-full backdrop-blur-sm bg-black/20 transition-all duration-300 transform hover:scale-105 text-lg"
            onClick={() => scrollToSection('#contact')}
          >
            {t('hero.cta.reserve')}
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-yellow-500/20 rounded-br-full"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/20 rounded-bl-full"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-red-500/20 rounded-tr-full"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-yellow-500/20 rounded-tl-full"></div>
      </div>
    </section>
  );
};

export default Hero;