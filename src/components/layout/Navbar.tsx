import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "../ui/button";
import { useLanguage } from "../../lib/LanguageContext";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav className="fixed top-0 inset-x-0 h-20 z-50 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-[#C5A059] to-[#E5D5B0] rounded-lg"></div>
          <span className="text-2xl font-bold tracking-tighter text-[#F5F5F5]">EstateAI</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400 uppercase tracking-widest">
          <Link to="/" className="hover:text-[#C5A059] transition-colors">{t('nav.home')}</Link>
          <Link to="/generator" className="hover:text-[#C5A059] transition-colors">{t('nav.generator')}</Link>
          <Link to="/pricing" className="hover:text-[#C5A059] transition-colors">{t('nav.pricing')}</Link>
          <Link to="/blog" className="hover:text-[#C5A059] transition-colors">{t('nav.blog')}</Link>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <div className="hidden lg:flex gap-2 text-xs font-bold border border-white/10 rounded-full px-3 py-1 bg-white/5">
            <span 
              className={`cursor-pointer transition-colors ${language === 'ru' ? 'text-[#C5A059]' : 'text-gray-500 hover:text-white'}`}
              onClick={() => setLanguage('ru')}
            >
              RU
            </span>
            <span className="opacity-30">|</span>
            <span 
              className={`cursor-pointer transition-colors ${language === 'cz' ? 'text-[#C5A059]' : 'text-gray-500 hover:text-white'}`}
              onClick={() => setLanguage('cz')}
            >
              CZ
            </span>
          </div>
          <Link to="/auth">
            <Button variant="ghost" className="hidden text-white/80 hover:text-white hover:bg-white/10 rounded-full px-6">
              {t('nav.signIn')}
            </Button>
          </Link>
          <Link to="/auth">
            <Button className="px-6 py-2.5 bg-white text-black text-sm font-bold rounded-full hover:bg-[#C5A059] transition-all transform active:scale-95">
              {t('nav.getStarted')}
            </Button>
          </Link>
        </div>
        <Button variant="ghost" size="icon" className="md:hidden text-white border border-white/10 bg-white/5">
          <Menu className="w-5 h-5" />
        </Button>
      </div>
    </nav>
  );
}
