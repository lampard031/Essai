import React from 'react';
import { Button } from './ui/button';
import { Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const LanguageSelector = ({ className = "" }) => {
  const { language, changeLanguage } = useLanguage();

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <Languages className="h-4 w-4 text-white/70" />
      <div className="flex rounded-lg overflow-hidden border border-white/20">
        <Button
          variant="ghost"
          size="sm"
          className={`px-3 py-1 text-xs font-medium transition-all duration-200 ${
            language === 'fr' 
              ? 'bg-yellow-500 text-black hover:bg-yellow-400' 
              : 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
          }`}
          onClick={() => changeLanguage('fr')}
        >
          FR
        </Button>
        <Button
          variant="ghost"
          size="sm" 
          className={`px-3 py-1 text-xs font-medium transition-all duration-200 ${
            language === 'en'
              ? 'bg-yellow-500 text-black hover:bg-yellow-400'
              : 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
          }`}
          onClick={() => changeLanguage('en')}
        >
          EN
        </Button>
      </div>
    </div>
  );
};

export default LanguageSelector;