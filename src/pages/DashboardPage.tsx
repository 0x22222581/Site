import { useAuth } from "../lib/useAuth";
import { Navigate, Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Settings, LogOut, FileText, History, MessageSquare, LayoutDashboard } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../lib/LanguageContext";

export default function DashboardPage() {
  const { user, loading, logout } = useAuth();
  const { t } = useLanguage();

  if (loading) return null;
  if (!user) return <Navigate to="/auth" replace />;

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-12 gap-8">
      
      {/* Sidebar Layout */}
      <aside className="w-64 flex-shrink-0 hidden md:flex flex-col gap-2">
         <div className="p-4 mb-4 bg-[#111] border border-white/5 rounded-2xl flex items-center gap-3">
           <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.email}`} alt="Avatar" className="w-10 h-10 rounded-xl border border-[#C5A059]/20" />
           <div className="overflow-hidden">
              <div className="text-sm font-bold tracking-tighter truncate text-[#F5F5F5]">{user.displayName || 'Agent'}</div>
              <div className="text-xs text-gray-500 truncate">{user.email}</div>
           </div>
         </div>
         
         <div className="space-y-1">
            <SidebarItem icon={<LayoutDashboard />} label={t('dashboard.overview')} active />
            <SidebarItem icon={<FileText />} label={t('dashboard.listings')} />
            <SidebarItem icon={<History />} label={t('dashboard.generations')} />
            <SidebarItem icon={<MessageSquare />} label={t('dashboard.chat')} />
         </div>
         
         <div className="mt-auto space-y-1 pt-6 border-t border-white/5">
            <SidebarItem icon={<Settings />} label={t('dashboard.settings')} />
            <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-gray-500 hover:text-[#C5A059] hover:bg-[#C5A059]/10 rounded-xl transition-colors">
              <LogOut className="w-4 h-4" />
              {t('dashboard.signout')}
            </button>
         </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col gap-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-light tracking-tight text-[#F5F5F5]" style={{ fontFamily: 'Georgia, serif' }}>{t('dashboard.overview')}</h1>
          <Link to="/generator">
            <Button className="bg-[#C5A059] text-black hover:bg-[#C5A059]/90 rounded-full font-bold shadow-[0_0_15px_rgba(197,160,89,0.3)]">
               {t('dashboard.generateNew')}
            </Button>
          </Link>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
           <StatCard label={t('dashboard.adsGenerated')} value="34" />
           <StatCard label={t('dashboard.tokensUsed')} value="1.2M" />
           <StatCard label={t('dashboard.currentPlan')} value="Premium" />
        </div>

        <div className="p-8 border border-white/5 bg-[#111] rounded-3xl mt-4 shadow-xl">
           <h3 className="text-lg font-bold tracking-tight mb-8 text-[#C5A059]" style={{ fontFamily: 'Georgia, serif' }}>{t('dashboard.recent')}</h3>
           
           <div className="space-y-1">
             {[1, 2, 3].map((i) => (
               <div key={i} className="flex items-center justify-between p-4 hover:bg-[#C5A059]/5 rounded-xl transition-colors cursor-pointer border-b border-white/5 last:border-0 group">
                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-lg bg-[#C5A059]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#C5A059]/20 transition-colors">
                       <FileText className="w-4 h-4 text-[#C5A059]" />
                    </div>
                    <div>
                       <div className="text-sm font-bold text-[#F5F5F5] group-hover:text-[#C5A059] transition-colors">Luxury Penthouse in Prague 1</div>
                       <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Generated 2 hours ago • Russian, Czech</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-gray-500 hover:text-[#C5A059] font-bold uppercase tracking-wider text-xs">{t('dashboard.view')}</Button>
               </div>
             ))}
           </div>
        </div>
      </main>

    </div>
  );
}

function SidebarItem({ icon, label, active }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-colors ${active ? 'bg-[#C5A059]/10 text-[#C5A059]' : 'text-gray-500 hover:text-[#C5A059] hover:bg-[#C5A059]/5'}`}>
       <div className="w-4 h-4 [&>svg]:w-full [&>svg]:h-full">{icon}</div>
       {label}
    </button>
  )
}

function StatCard({ label, value }: { label: string, value: string }) {
  return (
    <div className="p-6 border border-white/5 bg-[#111] rounded-3xl">
       <div className="text-gray-500 text-[10px] uppercase tracking-wider mb-2 font-bold">{label}</div>
       <div className="text-3xl font-light text-[#F5F5F5]" style={{ fontFamily: 'Georgia, serif' }}>{value}</div>
    </div>
  )
}
