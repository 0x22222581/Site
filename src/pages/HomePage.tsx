import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Copy, Sparkles, Building2, Globe, MessagesSquare, CheckCircle2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { useLanguage } from "../lib/LanguageContext";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero Section */}
      <section className="w-full relative flex flex-col md:flex-row overflow-hidden min-h-[calc(100vh-80px)]">
        {/* Background Glows */}
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-[#C5A059]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Content Left */}
        <div className="w-full md:w-[55%] p-8 md:p-16 flex flex-col justify-center z-10 mx-auto max-w-3xl md:max-w-none">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A059] w-fit"
          >
            <span className="flex h-2 w-2 rounded-full bg-[#C5A059] animate-pulse"></span>
            {t('home.heroTag')}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="text-5xl md:text-7xl font-light leading-[1.05] tracking-tight mb-8" style={{ fontFamily: 'Georgia, serif' }}
          >
            {t('home.heroTitle1')} <br /> {t('home.heroTitle2')} <span className="italic text-[#C5A059]">{t('home.heroTitleHighlight')}</span> 
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="text-lg text-gray-400 max-w-lg mb-10 leading-relaxed"
          >
            {t('home.heroDesc')}
          </motion.p>
          
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
             className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/auth">
              <button className="w-full sm:w-auto px-8 py-4 bg-[#C5A059] text-black font-bold rounded-xl shadow-[0_0_30px_rgba(197,160,89,0.3)] hover:scale-105 transition-transform">
                {t('home.btnStart')}
              </button>
            </Link>
            <Link to="/generator">
              <button className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 font-bold rounded-xl backdrop-blur-sm hover:bg-white/10 transition-colors">
                {t('home.btnDemo')}
              </button>
            </Link>
          </motion.div>
          
          {/* Feature Tags */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="mt-16 grid grid-cols-3 gap-6 opacity-60"
          >
            <div className="flex flex-col gap-1">
              <span className="text-xl font-bold">98%</span>
              <span className="text-[10px] uppercase tracking-widest">{t('home.accuracy')}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xl font-bold">12s</span>
              <span className="text-[10px] uppercase tracking-widest">{t('home.avgGen')}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xl font-bold">10+</span>
              <span className="text-[10px] uppercase tracking-widest">{t('home.channels')}</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side Dashboard Mockup */}
        <div className="w-full md:w-[45%] relative flex items-center justify-center md:justify-start hidden sm:flex min-h-[600px] overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, x: 50, rotate: 0 }}
            animate={{ opacity: 1, x: 0, rotate: -2 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="w-[520px] h-[580px] bg-[#111] rounded-3xl border border-white/10 shadow-2xl flex flex-col md:translate-x-12 relative z-20"
          >
            {/* Mockup Header */}
            <div className="h-14 bg-white/5 border-b border-white/5 flex items-center px-6 gap-3 flex-shrink-0">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              </div>
              <div className="flex-1 text-center text-[10px] uppercase tracking-widest opacity-40 font-bold">AI Property Suite v2.0</div>
            </div>
            
            {/* Mockup Content */}
            <div className="p-8 flex-1 flex flex-col gap-6 overflow-hidden">
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-tighter font-bold text-[#C5A059]">Input Details</label>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                  <div className="text-xs text-white/80 italic font-serif">Apartment in Prague 1, 120m², Panoramic View, Old Town...</div>
                </div>
              </div>

              <div className="space-y-4">
                 <div className="flex items-center justify-between">
                    <label className="text-[10px] uppercase tracking-tighter font-bold text-[#C5A059]">Output: Luxury Description</label>
                    <span className="text-[8px] bg-[#C5A059]/20 text-[#C5A059] px-2 py-0.5 rounded">CZ LANGUAGE</span>
                 </div>
                 <div className="p-5 rounded-xl bg-[#C5A059]/5 border border-[#C5A059]/20 text-sm leading-relaxed text-gray-300 font-serif">
                    Tento exkluzivní apartmán v srdci Prahy 1 nabízí bezkonkurenční výhledy na historické centrum. Moderní elegance se zde snoubí s prestižní adresou Starého Města...
                 </div>
              </div>

              {/* AI Actions Grid */}
              <div className="mt-auto grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg border border-white/10 bg-white/5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-xs">IG</div>
                  <span className="text-[10px] font-bold uppercase tracking-wider">Insta Post</span>
                </div>
                <div className="p-3 rounded-lg border border-white/10 bg-white/5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-xs">SEO</div>
                  <span className="text-[10px] font-bold uppercase tracking-wider">Meta Tags</span>
                </div>
                <div className="p-3 rounded-lg border border-white/10 bg-white/5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-xs">RU</div>
                  <span className="text-[10px] font-bold uppercase tracking-wider">Russian TR</span>
                </div>
                <div className="p-3 rounded-lg border border-[#C5A059] bg-[#C5A059]/10 flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#C5A059] text-black flex items-center justify-center text-xs font-bold">+</div>
                  <span className="text-[10px] font-bold uppercase tracking-wider">New Copy</span>
                </div>
              </div>
            </div>
          </motion.div>
          {/* Decor Elements */}
          <div className="absolute top-10 right-10 w-48 h-48 border border-[#C5A059]/30 rounded-full z-10 pointer-events-none" />
        </div>
      </section>

      {/* Feature Section */}
      <section className="w-full bg-[#050505] relative py-24 z-20">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light tracking-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>{t('home.featTitle')}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">{t('home.featDesc')}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={<Copy className="w-5 h-5" />}
              title={t('home.f1Title')}
              description={t('home.f1Desc')}
            />
            <FeatureCard
              icon={<Globe className="w-5 h-5" />}
              title={t('home.f2Title')}
              description={t('home.f2Desc')}
            />
            <FeatureCard
              icon={<Building2 className="w-5 h-5" />}
              title={t('home.f3Title')}
              description={t('home.f3Desc')}
            />
            <FeatureCard
              icon={<MessagesSquare className="w-5 h-5" />}
              title={t('home.f4Title')}
              description={t('home.f4Desc')}
            />
          </div>
        </div>
      </section>
      
      {/* Testimonials / Social Proof */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
        <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
          <div className="flex-1 space-y-6">
            <h3 className="text-3xl font-light tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>{t('home.quote')}</h3>
            <p className="text-gray-400 text-lg leading-relaxed font-serif italic">
              {t('home.quoteDesc')}
            </p>
            <div className="flex items-center gap-4 pt-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#C5A059] to-[#E5D5B0]" />
              <div>
                 <div className="font-bold text-[#F5F5F5] uppercase tracking-wider text-xs">Elena V.</div>
                 <div className="text-[10px] uppercase tracking-widest text-[#C5A059]">Luxury Broker, Prague</div>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full bg-[#111] border border-[#C5A059]/20 rounded-3xl p-8 shadow-2xl">
             <div className="uppercase tracking-[0.2em] text-[10px] font-bold text-[#C5A059] mb-6">Generated Result Preview</div>
             <div className="space-y-4">
               <div className="h-6 w-3/4 bg-[#C5A059]/10 rounded-md animate-pulse" />
               <div className="h-4 w-full bg-white/5 rounded-md animate-pulse" />
               <div className="h-4 w-full bg-white/5 rounded-md animate-pulse" />
               <div className="h-4 w-5/6 bg-white/5 rounded-md animate-pulse" />
             </div>
             <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-gray-400">
               <span>Instagram Output</span>
               <span className="text-[#C5A059]">0.6s generation time</span>
             </div>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#C5A059]/5 rounded-full blur-[120px] pointer-events-none" />
      </section>

      {/* Pricing Preview */}
      <section className="w-full bg-[#050505] py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/20 to-transparent"></div>
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl font-light tracking-tight mb-8" style={{ fontFamily: 'Georgia, serif' }}>{t('home.pricingTitle')}</h2>
          <div className="p-8 border border-[#C5A059]/20 rounded-3xl bg-[#111] shadow-[0_0_50px_rgba(197,160,89,0.05)] flex flex-col md:flex-row gap-8 items-center justify-between text-left">
            <div>
              <div className="text-2xl font-bold mb-2">{t('home.unlimited')}</div>
              <div className="text-gray-400 mb-6 font-serif italic">{t('home.unlimitedDesc')}</div>
              <ul className="space-y-3">
                {['Unlimited properties & generations', 'Priority Gemini AI Access', 'All languages & formats', 'AI Client Chat integration'].map((feat, i) => (
                   <li key={i} className="flex items-center gap-3 text-sm text-[#F5F5F5]">
                     <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                     {feat}
                   </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl min-w-[200px] border border-white/5">
              <div className="text-4xl font-light mb-1 text-[#C5A059]">$99</div>
              <div className="text-gray-500 text-[10px] uppercase tracking-widest font-bold mb-6">{t('home.perMonth')}</div>
              <Link to="/pricing" className="w-full">
                <Button className="w-full bg-[#C5A059] text-black hover:bg-[#C5A059]/90 font-bold rounded-xl h-12 shadow-[0_0_20px_rgba(197,160,89,0.2)]">
                  {t('home.viewPlans')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl border border-white/5 bg-[#111] hover:border-[#C5A059]/30 transition-all group">
      <div className="w-10 h-10 rounded-xl border border-[#C5A059]/20 flex items-center justify-center bg-[#C5A059]/10 mb-6 group-hover:scale-110 transition-transform text-[#C5A059]">
        {icon}
      </div>
      <h3 className="text-lg font-bold tracking-tight mb-2 text-[#F5F5F5]">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  )
}
