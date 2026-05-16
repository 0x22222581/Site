import { useState, useRef } from "react";
import { motion } from "motion/react";
import { Copy, Upload, Loader2, Sparkles } from "lucide-react";
import { Button } from "../components/ui/button";
import { useAuth } from "../lib/useAuth";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useLanguage } from "../lib/LanguageContext";

export default function GeneratorPage() {
  const { user } = useAuth();
  const { t, language } = useLanguage();
  
  // Form State
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [district, setDistrict] = useState("");
  const [rooms, setRooms] = useState("");
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);

  const handleGenerate = async () => {
    if (!description && !price && !district && !rooms) return;
    
    setIsGenerating(true);
    setResult(null);

    const prompt = `
      Create a luxury real estate full marketing package for the following property:
      - Raw description: ${description}
      - Price: ${price}
      - District/Area: ${district}
      - Rooms: ${rooms}
      - Output Language: ${language === 'ru' ? 'Russian' : 'Czech'}
      
      Please format your response using Markdown with the following sections clearly separated:
      
      # Luxury Sales Text (English)
      # SEO Description (English)
      # Instagram Post (with emojis and hashtags)
      # OLX Ad Format
      # Sreality.cz Format
      
      # Russian Translation (Full luxury text)
      # Czech Translation (Full luxury text)
      
      Act as a high-end luxury real estate consultant. Tone should be exclusive, premium, and compelling.
    `;

    try {
      let fileData: { mimeType: string; data: string } | null = null;
      if (file) {
        const buffer = await file.arrayBuffer();
        const base64 = btoa(new Uint8Array(buffer).reduce((data, byte) => data + String.fromCharCode(byte), ''));
        fileData = {
          mimeType: file.type,
          data: base64
        };
      }

      const res = await fetch("/api/gemini/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          prompt, 
          files: fileData ? [fileData] : []
        })
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setResult(data.text);

      if (user) {
         try {
           await addDoc(collection(db, "generations"), {
             userId: user.uid,
             input: { description, price, district, rooms },
             output: data.text,
             createdAt: serverTimestamp()
           });
         } catch (e) {
           console.error("Failed to save to firestore", e);
         }
      }
    } catch (err) {
      console.error(err);
      alert("Generation failed. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      alert("Copied to clipboard!");
    }
  };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-24 gap-8 flex-col lg:flex-row">
      
      {/* Input Side */}
      <div className="w-full lg:w-[400px] flex-shrink-0 flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-2 text-[#F5F5F5]" style={{ fontFamily: 'Georgia, serif' }}>{t('generator.title')}</h2>
          <p className="text-gray-400 text-sm font-serif italic">{t('generator.desc')}</p>
        </div>

        <div className="space-y-5">
           {/* Photo Upload - Design only, functionality simulated */}
           <div>
             <label className="text-[10px] uppercase tracking-wider font-bold mb-2 block text-[#C5A059]">{t('generator.photo')}</label>
             <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-32 border border-[#C5A059]/20 border-dashed rounded-2xl flex flex-col items-center justify-center text-gray-500 hover:text-[#C5A059] hover:bg-[#C5A059]/5 transition-colors cursor-pointer bg-[#111] overflow-hidden relative"
             >
                {file ? (
                  <>
                    <img src={URL.createObjectURL(file)} alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-60" />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center z-10 transition-opacity hover:opacity-100 opacity-0 text-white">
                      <Upload className="w-6 h-6 mb-2" />
                      <span className="text-sm">{t('generator.changePhoto') || 'Change photo'}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <Upload className="w-6 h-6 mb-2" />
                    <span className="text-sm">{t('generator.upload')}</span>
                  </>
                )}
             </div>
             <input type="file" className="hidden" ref={fileInputRef} onChange={(e) => setFile(e.target.files?.[0] || null)} accept="image/*" />
           </div>

           <div>
             <label className="text-[10px] uppercase tracking-wider font-bold mb-2 block text-[#C5A059]">{t('generator.rawDesc')}</label>
             <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t('generator.rawDescPlaceholder')}
                className="w-full h-32 bg-[#111] border border-white/5 rounded-xl p-4 text-sm text-[#F5F5F5] placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all resize-none"
             />
           </div>
           
           <div className="grid grid-cols-2 gap-4">
             <div>
               <label className="text-[10px] uppercase tracking-wider font-bold mb-2 block text-[#C5A059]">{t('generator.rooms')}</label>
               <input 
                  type="text" 
                  value={rooms}
                  onChange={(e) => setRooms(e.target.value)}
                  placeholder={t('generator.roomsPlaceholder')}
                  className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all"
               />
             </div>
             <div>
               <label className="text-[10px] uppercase tracking-wider font-bold mb-2 block text-[#C5A059]">{t('generator.price')}</label>
               <input 
                  type="text" 
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder={t('generator.pricePlaceholder')}
                  className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all"
               />
             </div>
           </div>

           <div>
             <label className="text-[10px] uppercase tracking-wider font-bold mb-2 block text-[#C5A059]">{t('generator.district')}</label>
             <input 
                type="text" 
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder={t('generator.districtPlaceholder')}
                className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all"
             />
           </div>

           <Button 
              onClick={handleGenerate} 
              disabled={isGenerating || (!description && !price)}
              className="w-full bg-[#C5A059] text-black hover:bg-[#C5A059]/90 font-bold h-12 rounded-xl flex items-center justify-center gap-2 mt-4 shadow-[0_0_20px_rgba(197,160,89,0.2)]"
            >
              {isGenerating ? <Loader2 className="w-4 h-4 animate-spin text-black" /> : <Sparkles className="w-4 h-4 text-black" />}
              {isGenerating ? t('generator.btnGenerating') : t('generator.btnGenerate')}
           </Button>
           
           {!user && (
             <p className="text-xs text-gray-500 text-center mt-4 font-serif italic" dangerouslySetInnerHTML={{ __html: t('generator.guestMsg') }}></p>
           )}
        </div>
      </div>

      {/* Output Side */}
      <div className="flex-1 flex flex-col border border-white/10 rounded-3xl bg-[#111] shadow-2xl overflow-hidden min-h-[500px]">
         <div className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-white/[0.02]">
            <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">{t('generator.previewTitle')}</span>
            {result && (
              <Button variant="ghost" size="sm" onClick={copyToClipboard} className="text-gray-400 hover:text-[#C5A059] hover:bg-[#C5A059]/10 text-xs font-bold uppercase tracking-wider">
                <Copy className="w-4 h-4 mr-2" />
                {t('generator.copyAll')}
              </Button>
            )}
         </div>
         
         <div className="flex-1 p-6 md:p-8 overflow-y-auto">
            {isGenerating ? (
              <div className="w-full h-full flex items-center justify-center flex-col gap-4">
                <div className="relative">
                   <div className="w-12 h-12 border-2 border-[#C5A059]/20 border-t-[#C5A059] rounded-full animate-spin" />
                   <div className="absolute inset-0 block w-12 h-12 border-2 border-[#C5A059]/20 border-b-[#C5A059] rounded-full animate-spin delay-150" />
                </div>
                <div className="text-[#C5A059]/60 text-[10px] uppercase tracking-widest font-bold animate-pulse">{t('generator.drafting')}</div>
              </div>
            ) : result ? (
              <div className="prose prose-invert prose-p:text-gray-300 prose-headings:font-bold prose-headings:text-[#C5A059] prose-headings:font-serif max-w-none">
                {/* 
                  Instead of importing react-markdown, we'll just display it as pre-wrap 
                  for MVP/cleanliness, or you can add react-markdown later.
                */}
                <div className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-300">{result}</div>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center flex-col gap-3 text-center">
                 <div className="w-16 h-16 rounded-2xl bg-[#C5A059]/5 border border-[#C5A059]/20 flex items-center justify-center mb-2">
                    <Sparkles className="w-6 h-6 text-[#C5A059]" />
                 </div>
                 <div className="text-[10px] uppercase tracking-widest font-bold text-gray-400">{t('generator.readyTitle')}</div>
                 <div className="text-sm font-serif italic text-gray-500 max-w-xs">{t('generator.readyDesc')}</div>
              </div>
            )}
         </div>
      </div>

    </div>
  );
}
