import { Link } from "react-router-dom";
import { useLanguage } from "../lib/LanguageContext";

const blogPosts = [
  {
    id: 1,
    title: "How AI is reshaping the luxury property discovery process",
    desc: "Discover how top European agencies are utilizing generative content to reach international buyers faster than ever before.",
    date: "May 2026",
    category: "Marketing",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Optimizing your real estate listings for SEO",
    desc: "Learn the key strategies to rank your properties higher on search engines and attract more qualified leads in highly competitive markets.",
    date: "April 2026",
    category: "SEO",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "The rise of international buyers in Prague's luxury market",
    desc: "An in-depth analysis of foreign investment trends from recent months and how to adapt your agency's marketing to international clients.",
    date: "March 2026",
    category: "Market Trends",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80"
  }
];

export default function BlogPage() {
  const { t } = useLanguage();

  return (
    <div className="flex-1 flex flex-col items-center justify-center pt-32 pb-24 px-4 w-full max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>{t('blog.title')}</h1>
        <p className="text-gray-400 max-w-lg mx-auto font-serif italic">{t('blog.desc')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {blogPosts.map((post) => (
          <div key={post.id} className="group cursor-pointer">
            <div className="aspect-[4/3] w-full bg-[#111] rounded-2xl mb-4 overflow-hidden relative border border-[#C5A059]/10">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
            </div>
            <div className="text-[10px] uppercase tracking-widest text-[#C5A059] font-bold mb-2">{post.category} • {post.date}</div>
            <h3 className="text-lg font-bold leading-snug mb-2 text-[#F5F5F5] group-hover:text-[#C5A059] transition-colors">
              {post.title}
            </h3>
            <p className="text-sm text-gray-400 line-clamp-2">
              {post.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
