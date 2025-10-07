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
    <section id="hero" className="relative overflow-hidden bg-black">
      {/* Mobile Version - Deux sections distinctes */}
      <div className="lg:hidden">
        
        {/* SECTION 1 MOBILE : Vidéo horizontale + nom casino seulement */}
        <div className="relative w-screen overflow-hidden" style={{height: '55vh'}}>
          {/* Video Background Horizontal */}
          <div className="absolute inset-0 z-0">
            <video
              ref={videoRef}
              className="hero-video"
              style={{
                width: '100vw',
                height: '55vh',
                objectFit: 'cover'
              }}
              muted
              autoPlay
              loop
              playsInline
              preload="metadata"
              poster="https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=1920&h=1080&fit=crop"
            >
              <source src="/casino-video.mp4" type="video/mp4" />
              <source src="./casino-video.mp4" type="video/mp4" />
              Votre navigateur ne supporte pas la lecture vidéo.
            </video>
            
            {/* Overlay sombre mobile */}
            <div className="absolute inset-0 bg-black/40 z-10"></div>
          </div>
          
          {/* Fallback background mobile */}
          <div className="absolute inset-0 bg-gradient-to-br from-black via-red-950/50 to-yellow-900/30 -z-10">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-30"></div>
          </div>

          {/* Logo + nom du casino au centre */}
          <div className="absolute inset-0 z-20 flex items-center justify-center">
            <div className="text-center">
              {/* Logo du casino */}
              <div className="mb-4">
                <img 
                  src="https://customer-assets.emergentagent.com/job_bfcf573f-3f35-45ed-8482-517185aee71f/artifacts/89y4fcq0_Untitled%20design%20%281%29.png" 
                  alt="TRIPLE 7 Casino" 
                  className="h-16 w-auto mx-auto drop-shadow-2xl"
                />
              </div>
              <h1 className="text-5xl md:text-6xl font-black tracking-tight">
                <span className="text-transparent bg-gradient-to-r from-yellow-400 via-yellow-500 to-red-500 bg-clip-text drop-shadow-2xl">
                  TRIPLE 7
                </span>
              </h1>
              <div className="h-2 w-20 bg-gradient-to-r from-yellow-400 to-red-500 mx-auto rounded-full mt-3"></div>
            </div>
          </div>
        </div>
        
        {/* SECTION 2 MOBILE : Background fixe couleur + tout le reste du contenu */}
        <div className="bg-gradient-to-br from-gray-900 via-black to-gray-900 px-4 py-16">
          
          {/* Subtitle et badge */}
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-black text-white drop-shadow-lg mb-4">
              {t('hero.subtitle')}
            </h2>
            <div className="inline-block bg-red-600 text-white px-4 py-2 rounded-full font-bold">
              🏆 L'EXPÉRIENCE ULTIME DU JEU 🏆
            </div>
          </div>

          {/* Description Mobile */}
          <p className="text-lg text-white font-bold mb-8 max-w-2xl mx-auto text-center drop-shadow-lg">
            {t('hero.description')}
          </p>

          {/* Key Features Mobile */}
          <div className="grid grid-cols-1 gap-6 mb-12">
            <div className="bg-gradient-to-br from-black via-gray-900/90 to-black backdrop-blur-sm rounded-2xl p-6 border-2 border-yellow-500/40 shadow-2xl">
              <div className="bg-yellow-400 rounded-full p-3 w-fit mx-auto mb-4">
                <Trophy className="h-8 w-8 text-black" />
              </div>
              <h3 className="text-lg font-black text-white mb-2 text-center drop-shadow-lg">🎰 {t('hero.features.machines')}</h3>
              <p className="text-white/90 text-center font-medium text-sm">{t('hero.features.machinesDesc')}</p>
              <div className="mt-3 bg-yellow-500/20 rounded-lg px-3 py-1 text-center">
                <span className="text-yellow-400 font-bold text-sm">300+ MACHINES</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-black via-gray-900/90 to-black backdrop-blur-sm rounded-2xl p-6 border-2 border-red-500/40 shadow-2xl">
              <div className="bg-red-600 rounded-full p-3 w-fit mx-auto mb-4">
                <Calendar className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-black text-white mb-2 text-center drop-shadow-lg">🎁 {t('hero.features.promotions')}</h3>
              <p className="text-white/90 text-center font-medium text-sm">{t('hero.features.promotionsDesc')}</p>
              <div className="mt-3 bg-red-500/20 rounded-lg px-3 py-1 text-center">
                <span className="text-red-400 font-bold text-sm">PROMOS QUOTIDIENNES</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-black via-gray-900/90 to-black backdrop-blur-sm rounded-2xl p-6 border-2 border-yellow-500/40 shadow-2xl">
              <div className="bg-yellow-400 rounded-full p-3 w-fit mx-auto mb-4">
                <Clock className="h-8 w-8 text-black" />
              </div>
              <h3 className="text-lg font-black text-white mb-2 text-center drop-shadow-lg">⏰ {t('hero.features.hours')}</h3>
              <p className="text-white/90 text-center font-medium text-sm">{t('hero.features.hoursDesc')}</p>
              <div className="mt-3 bg-yellow-500/20 rounded-lg px-3 py-1 text-center">
                <span className="text-yellow-400 font-bold text-sm">OUVERT 7J/7</span>
              </div>
            </div>
          </div>

          {/* CTA Buttons Mobile */}
          <div className="flex flex-col gap-4 justify-center items-center">
            <Button 
              size="lg"
              className="w-full max-w-sm bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-black text-lg px-8 py-4 rounded-xl shadow-2xl transition-all duration-300 transform hover:scale-105"
              onClick={() => scrollToSection('#contact')}
            >
              🎰 {t('hero.cta.reserve')} 🎰
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="w-full max-w-sm bg-transparent border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-black text-lg px-8 py-4 rounded-xl shadow-2xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
              onClick={() => scrollToSection('#winners')}
            >
              🏆 VOIR LES GAGNANTS 🏆
            </Button>
          </div>
        </div>
      </div>

      {/* Desktop Version - Avec espacement pour header fixe */}
      <div className="hidden lg:flex min-h-screen items-center justify-center pt-20 pb-16">
        {/* Video Background Desktop */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            muted
            autoPlay
            loop
            playsInline
            preload="metadata"
            poster="https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=1920&h=1080&fit=crop"
          >
            <source src="/casino-video.mp4" type="video/mp4" />
            <source src="./casino-video.mp4" type="video/mp4" />
            Votre navigateur ne supporte pas la lecture vidéo.
          </video>
          
          {/* Overlay sombre desktop */}
          <div className="absolute inset-0 bg-black/40 z-10"></div>
        </div>
        
        {/* Fallback background desktop */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-red-950/50 to-yellow-900/30 -z-10">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-30"></div>
        </div>

        {/* Hero Content Desktop */}
        <div className="relative z-20 text-center max-w-6xl mx-auto px-4 py-8">
          {/* Logo supprimé du hero */}

          {/* Main Title Spectaculaire */}
          <div className="mb-8 animate-fade-in-up">
            <h1 className="text-7xl md:text-9xl font-black mb-4 tracking-tight">
              <span className="text-transparent bg-gradient-to-r from-yellow-400 via-yellow-500 to-red-500 bg-clip-text drop-shadow-2xl">
                TRIPLE 7
              </span>
            </h1>
            <div className="h-2 w-32 bg-gradient-to-r from-yellow-400 to-red-500 mx-auto rounded-full"></div>
          </div>

          {/* Subtitle Amélioré */}
          <div className="mb-6 animate-fade-in-up delay-200">
            <h2 className="text-3xl md:text-5xl font-black text-white drop-shadow-lg mb-2">
              {t('hero.subtitle')}
            </h2>
            <div className="inline-block bg-red-600 text-white px-6 py-2 rounded-full font-bold text-lg">
              🏆 L'EXPÉRIENCE ULTIME DU JEU 🏆
            </div>
          </div>

          {/* Description Renforcée */}
          <p className="text-xl md:text-2xl text-white font-bold mb-8 max-w-4xl mx-auto animate-fade-in-up delay-400 drop-shadow-lg">
            {t('hero.description')}
          </p>

          {/* Key Features Spectaculaires */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 animate-fade-in-up delay-500">
            <div className="bg-gradient-to-br from-black via-gray-900/90 to-black backdrop-blur-sm rounded-2xl p-8 border-2 border-yellow-500/40 hover:border-yellow-400/60 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-yellow-500/20">
              <div className="bg-yellow-400 rounded-full p-3 w-fit mx-auto mb-4">
                <Trophy className="h-10 w-10 text-black" />
              </div>
              <h3 className="text-xl font-black text-white mb-3 drop-shadow-lg">🎰 {t('hero.features.machines')}</h3>
              <p className="text-white/90 font-medium">{t('hero.features.machinesDesc')}</p>
              <div className="mt-4 bg-yellow-500/20 rounded-lg px-3 py-1 text-center">
                <span className="text-yellow-400 font-bold text-sm">300+ MACHINES</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-black via-gray-900/90 to-black backdrop-blur-sm rounded-2xl p-8 border-2 border-red-500/40 hover:border-red-400/60 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-red-500/20">
              <div className="bg-red-600 rounded-full p-3 w-fit mx-auto mb-4">
                <Calendar className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-black text-white mb-3 drop-shadow-lg">🎁 {t('hero.features.promotions')}</h3>
              <p className="text-white/90 font-medium">{t('hero.features.promotionsDesc')}</p>
              <div className="mt-4 bg-red-500/20 rounded-lg px-3 py-1 text-center">
                <span className="text-red-400 font-bold text-sm">PROMOS QUOTIDIENNES</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-black via-gray-900/90 to-black backdrop-blur-sm rounded-2xl p-8 border-2 border-yellow-500/40 hover:border-yellow-400/60 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-yellow-500/20">
              <div className="bg-yellow-400 rounded-full p-3 w-fit mx-auto mb-4">
                <Clock className="h-10 w-10 text-black" />
              </div>
              <h3 className="text-xl font-black text-white mb-3 drop-shadow-lg">⏰ {t('hero.features.hours')}</h3>
              <p className="text-white/90 font-medium">{t('hero.features.hoursDesc')}</p>
              <div className="mt-4 bg-yellow-500/20 rounded-lg px-3 py-1 text-center">
                <span className="text-yellow-400 font-bold text-sm">OUVERT 7J/7</span>
              </div>
            </div>
          </div>

          {/* CTA Buttons Spectaculaires */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up delay-600">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-black text-xl px-12 py-6 rounded-xl shadow-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-red-600/25 border-2 border-red-500/50"
              onClick={() => scrollToSection('#contact')}
            >
              🎰 {t('hero.cta.reserve')} 🎰
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="bg-transparent border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-black text-xl px-12 py-6 rounded-xl shadow-2xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
              onClick={() => scrollToSection('#winners')}
            >
              🏆 VOIR LES GAGNANTS 🏆
            </Button>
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