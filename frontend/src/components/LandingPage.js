import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { ChevronDown, Globe } from "lucide-react";
import Spline from '@splinetool/react-spline';

const translations = {
  tr: {
    tagline: "Oyun & Sesli Sohbet — Eğlenceye tek dokunuş.",
    futureTitle: "Geleceğin Yaşam Tarzı",
    futureDesc: "Oyun, sohbet ve topluluk deneyimini tek yerde topla; daha özgür, daha eğlenceli.",
    communityTitle: "Sağlıklı ve Güzel Topluluk",
    communityDesc: "Saygı ve güven temelinde; eğlence, keşif ve yeni arkadaşlıklar.",
    downloadTitle: "Şimdi İndir",
    downloadDesc: "LUMARLİVE deneyimini mobil cihazında yaşa",
    webApp: "Web Uygulamasını Aç",
    terms: "Şartlar",
    privacy: "Gizlilik",
    about: "Hakkında"
  },
  en: {
    tagline: "Gaming & Voice Chat — Fun at one touch.",
    futureTitle: "Future Lifestyle",
    futureDesc: "Combine gaming, chat and community experience in one place; more free, more fun.",
    communityTitle: "Healthy and Beautiful Community",
    communityDesc: "Based on respect and trust; entertainment, discovery and new friendships.",
    downloadTitle: "Download Now",
    downloadDesc: "Experience LUMARLİVE on your mobile device",
    webApp: "Open Web App",
    terms: "Terms",
    privacy: "Privacy",
    about: "About"
  },
  ar: {
    tagline: "الألعاب والدردشة الصوتية — المتعة بلمسة واحدة.",
    futureTitle: "أسلوب حياة المستقبل",
    futureDesc: "اجمع تجربة الألعاب والدردشة والمجتمع في مكان واحد؛ أكثر حرية وأكثر متعة.",
    communityTitle: "مجتمع صحي وجميل",
    communityDesc: "على أساس الاحترام والثقة؛ الترفيه والاستكشاف والصداقات الجديدة.",
    downloadTitle: "تحميل الآن",
    downloadDesc: "اختبر LUMARLİVE على جهازك المحمول",
    webApp: "فتح تطبيق الويب",
    terms: "الشروط",
    privacy: "الخصوصية",
    about: "حول"
  }
};

const LandingPage = () => {
  const [currentLang, setCurrentLang] = useState('tr');
  const [isRTL, setIsRTL] = useState(false);

  useEffect(() => {
    setIsRTL(currentLang === 'ar');
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  }, [currentLang]);

  const t = translations[currentLang];

  const handleLanguageChange = (lang) => {
    setCurrentLang(lang);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="dark-container" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Navigation Header */}
      <header className="dark-header">
        <div className="dark-logo-container">
          <img src="/logo.svg" alt="LUMARLİVE" className="dark-logo" />
          <span className="logo-text">LUMARLİVE</span>
        </div>
        
        <nav className="dark-nav">
          <div className="language-selector">
            <Globe className="w-5 h-5" />
            <select 
              value={currentLang} 
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="lang-select"
            >
              <option value="tr">TR</option>
              <option value="en">EN</option>
              <option value="ar">AR</option>
            </select>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <div className="hero-content">
          <div className="hero-left">
            <h1 className="hero-title">LUMARLİVE</h1>
            <p className="hero-tagline">{t.tagline}</p>
            
            <div className="cta-buttons">
              <a href="#" className="store-badge">
                <img src="/google-play-badge.png" alt="Get it on Google Play" />
              </a>
              <a href="#" className="store-badge">
                <img src="/app-store-badge.png" alt="Download on the App Store" />
              </a>
            </div>
            
            <Button 
              className="btn-secondary web-app-btn"
              onClick={() => window.open('#', '_blank')}
            >
              {t.webApp}
            </Button>
          </div>
          
          <div className="hero-right">
            <div className="spline-container">
              <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
            </div>
          </div>
        </div>
        
        <div className="scroll-indicator" onClick={() => scrollToSection('future')}>
          <ChevronDown className="w-8 h-8 animate-bounce" />
        </div>
      </section>

      {/* Future Lifestyle Section */}
      <section id="future" className="content-section">
        <div className="section-content">
          <div className="text-content text-left">
            <h2 className="section-title">{t.futureTitle}</h2>
            <p className="section-description">{t.futureDesc}</p>
          </div>
          <div className="image-content">
            <img 
              src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwzfHxnYW1pbmd8ZW58MHx8fHwxNzU2NjAwOTI3fDA&ixlib=rb-4.1.0&q=85"
              alt="Future Gaming Lifestyle"
              className="section-image"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="content-section">
        <div className="section-content reverse">
          <div className="image-content">
            <img 
              src="https://images.unsplash.com/photo-1555819207-d089c9205ba5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwzfHxzb2NpYWwlMjBjaGF0fGVufDB8fHx8MTc1NjYwMDkzMnww&ixlib=rb-4.1.0&q=85"
              alt="Community Together"
              className="section-image"
              loading="lazy"
            />
          </div>
          <div className="text-content text-right">
            <h2 className="section-title">{t.communityTitle}</h2>
            <p className="section-description">{t.communityDesc}</p>
          </div>
        </div>
      </section>

      {/* Store Section */}
      <section id="store" className="store-section">
        <div className="store-content">
          <h2 className="store-title">{t.downloadTitle}</h2>
          <p className="store-description">{t.downloadDesc}</p>
          
          <div className="store-badges">
            <a href="#" className="store-badge-large">
              <img src="/google-play-badge.png" alt="Get it on Google Play" />
            </a>
            <a href="#" className="store-badge-large">
              <img src="/app-store-badge.png" alt="Download on the App Store" />
            </a>
          </div>
          
          <Button 
            className="btn-primary web-app-main"
            onClick={() => window.open('#', '_blank')}
          >
            {t.webApp}
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="dark-footer">
        <div className="footer-content">
          <div className="footer-links">
            <a href="#" className="footer-link">{t.terms}</a>
            <a href="#" className="footer-link">{t.privacy}</a>
            <a href="#" className="footer-link">{t.about}</a>
          </div>
          <p className="footer-copyright">
            © 2025 LUMARLİVE. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;