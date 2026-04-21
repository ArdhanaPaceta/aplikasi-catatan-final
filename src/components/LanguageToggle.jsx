import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button onClick={toggleLanguage} className="language-toggle">
      {language === 'id' ? '🇬🇧 English' : '🇮🇩 Indonesia'}
    </button>
  );
}

export default LanguageToggle;