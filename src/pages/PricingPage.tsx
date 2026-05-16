import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useLanguage } from "../lib/LanguageContext";

export default function PricingPage() {
  const { t } = useLanguage();

  return (
    <div className="flex-1 flex flex-col items-center justify-center pt-32 pb-24 px-4 w-full max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-light tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>{t('pricing.title')}</h1>
        <p className="text-lg text-gray-400 max-w-xl mx-auto">
          {t('pricing.desc')}
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl"
      >
        {/* Basic Plan */}
        <div className="p-8 rounded-3xl border border-white/5 bg-[#111] flex flex-col">
          <div className="text-xl font-bold mb-2 text-[#F5F5F5]">{t('pricing.basic')}</div>
          <div className="text-gray-500 text-sm mb-6 pb-6 border-b border-white/5 font-serif italic">{t('pricing.basicDesc')}</div>
          <div className="mb-8">
            <span className="text-5xl font-light text-[#F5F5F5]">$29</span>
            <span className="text-gray-500 ml-2">{t('pricing.month')}</span>
          </div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="text-sm text-gray-400 flex gap-3"><span className="text-[#C5A059]">✓</span> {t('pricing.p1')}</li>
            <li className="text-sm text-gray-400 flex gap-3"><span className="text-[#C5A059]">✓</span> {t('pricing.p2')}</li>
            <li className="text-sm text-gray-400 flex gap-3"><span className="text-[#C5A059]">✓</span> {t('pricing.p3')}</li>
          </ul>
          <Link to="/auth" className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 text-center rounded-xl font-bold text-sm text-[#F5F5F5] transition-colors border border-white/10">
            {t('pricing.btnGetStarted')}
          </Link>
        </div>

        {/* Premium Plan */}
        <div className="p-8 rounded-3xl border border-[#C5A059]/30 bg-[#111] shadow-[0_0_50px_rgba(197,160,89,0.05)] flex flex-col relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />
          <div className="text-xl font-bold mb-2 flex items-center justify-between text-[#F5F5F5]">
            {t('pricing.premium')}
            <span className="text-[10px] uppercase tracking-widest bg-[#C5A059] text-black px-3 py-1 rounded-full font-bold">{t('pricing.popular')}</span>
          </div>
          <div className="text-[#C5A059]/70 text-sm mb-6 pb-6 border-b border-white/5 font-serif italic">{t('pricing.premiumDesc')}</div>
          <div className="mb-8">
            <span className="text-5xl font-light text-[#C5A059]">$99</span>
            <span className="text-gray-500 ml-2">{t('pricing.month')}</span>
          </div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="text-sm text-[#F5F5F5] flex gap-3"><span className="text-[#C5A059]">✓</span> {t('pricing.p4')}</li>
            <li className="text-sm text-[#F5F5F5] flex gap-3"><span className="text-[#C5A059]">✓</span> {t('pricing.p5')}</li>
            <li className="text-sm text-[#F5F5F5] flex gap-3"><span className="text-[#C5A059]">✓</span> {t('pricing.p6')}</li>
            <li className="text-sm text-[#F5F5F5] flex gap-3"><span className="text-[#C5A059]">✓</span> {t('pricing.p7')}</li>
          </ul>
          <Link to="/auth" className="w-full py-3 px-4 bg-[#C5A059] text-black hover:bg-[#C5A059]/90 text-center rounded-xl font-bold text-sm transition-colors shadow-[0_0_20px_rgba(197,160,89,0.2)]">
            {t('pricing.btnPremium')}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
