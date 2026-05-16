import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#050505] z-50">
      <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-gradient-to-tr from-[#C5A059] to-[#E5D5B0] rounded-md"></div>
              <span className="font-bold tracking-tighter text-[#F5F5F5]">EstateAI</span>
            </Link>
            <p className="text-gray-500 leading-relaxed mb-6">
              The premium generative AI platform designed exclusively for luxury real estate professionals.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-[#F5F5F5] uppercase tracking-wider text-[10px] mb-2">Product</h4>
            <Link to="/generator" className="text-gray-500 hover:text-[#C5A059] transition-colors">AI Generator</Link>
            <Link to="/pricing" className="text-gray-500 hover:text-[#C5A059] transition-colors">Pricing</Link>
            <Link to="/dashboard" className="text-gray-500 hover:text-[#C5A059] transition-colors">Dashboard</Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-[#F5F5F5] uppercase tracking-wider text-[10px] mb-2">Company</h4>
            <Link to="/blog" className="text-gray-500 hover:text-[#C5A059] transition-colors">Blog</Link>
            <a href="#" className="text-gray-500 hover:text-[#C5A059] transition-colors">About Us</a>
            <a href="#" className="text-gray-500 hover:text-[#C5A059] transition-colors">Contact</a>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-[#F5F5F5] uppercase tracking-wider text-[10px] mb-2">Legal</h4>
            <a href="#" className="text-gray-500 hover:text-[#C5A059] transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-[#C5A059] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 px-10 flex flex-col md:flex-row items-center justify-between gap-6 max-w-7xl mx-auto">
        <div className="flex gap-10 opacity-40 grayscale hover:grayscale-0 transition-all cursor-default flex-wrap justify-center">
          <span className="text-xs font-black uppercase italic text-[#F5F5F5]">Sreality.cz</span>
          <span className="text-xs font-black uppercase italic text-[#F5F5F5]">Savills</span>
          <span className="text-xs font-black uppercase italic text-[#F5F5F5]">Knight Frank</span>
          <span className="text-xs font-black uppercase italic text-[#F5F5F5]">Christie's</span>
        </div>
        <div className="text-[10px] uppercase tracking-[0.3em] text-gray-500 text-center">
          The Future of Luxury Real Estate &copy; {new Date().getFullYear()} EstateAI
        </div>
      </div>
    </footer>
  );
}
