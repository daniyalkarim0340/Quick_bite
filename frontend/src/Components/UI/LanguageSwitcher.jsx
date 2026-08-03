import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, ChevronDown } from 'lucide-react';
import Button from './Button';

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
];

const LanguageSwitcher = ({ dark = false }) => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLanguage = languages.find((lang) => lang.code === i18n.language) || languages[0];

  const toggleDropdown = () => setIsOpen(!isOpen);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <Button
        onClick={toggleDropdown}
        className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-200 border ${
          dark 
            ? 'bg-[#1F2937] text-white border-white/20 hover:bg-[#1F2937]' 
            : 'bg-white text-[#1F2937] border-gray-200 hover:bg-gray-50'
        } shadow-sm active:scale-95`}
      >
        <Globe size={18} className={dark ? 'text-orange-400' : 'text-[#E63946]'} />
        <span className="text-sm font-medium">{currentLanguage.flag}</span>
        <ChevronDown 
          size={16} 
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </Button>

      {isOpen && (
        <div className={`absolute right-0 mt-2 w-40 rounded-xl shadow-xl z-50 overflow-hidden border ${
          dark ? 'bg-[#1F2937] border-white/10' : 'bg-white border-gray-100'
        } animate-in fade-in zoom-in duration-200`}>
          <div className="py-1">
            {languages.map((lang) => (
              <Button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                  i18n.language === lang.code
                    ? (dark ? 'bg-orange-500/10 text-orange-400' : 'bg-orange-50 text-[#E63946]')
                    : (dark ? 'text-gray-300 hover:bg-white/5' : 'text-gray-700 hover:bg-gray-50')
                }`}
              >
                <span className="text-base">{lang.flag}</span>
                <span className="font-poppins">{lang.name}</span>
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;

