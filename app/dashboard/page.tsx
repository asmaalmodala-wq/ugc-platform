"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Plus, Video, TrendingUp, Users, 
  ExternalLink, MoreVertical, PlayCircle, CreditCard, Megaphone, Sparkles, BarChart3
} from "lucide-react";

// التعديل: تأكدي من مسارات الـ Navbar والـ Button في مشروعك
// import { Navbar } from "../../components/ui/layout/Navbar";

const stats = [
  { label: "Total Videos", value: "42", change: "+12%", icon: Video },
  { label: "Total Spend", value: "$1,240", change: "+8%", icon: CreditCard },
  { label: "Avg. ROAS", value: "4.2x", change: "+0.5x", icon: TrendingUp },
  { label: "Ad Impressions", value: "128k", change: "+18%", icon: Users },
];

const recentVideos = [
  { id: 1, name: "Glow Skin Serum UGC", status: "Completed", date: "2 mins ago", thumbnail: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=200&h=200&fit=crop" },
  { id: 2, name: "Wireless Earbuds Hook A/B", status: "Processing", date: "15 mins ago", thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=200&h=200&fit=crop" },
  { id: 3, name: "Eco Water Bottle Promo", status: "Completed", date: "1 hour ago", thumbnail: "https://images.unsplash.com/photo-1602143307812-a9612eca103d?q=80&w=200&h=200&fit=crop" },
];

export default function DashboardOverview() {
  const [isOpen, setIsOpen] = useState(false);
  const [productUrl, setProductUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const savedUrl = localStorage.getItem("temp_product_url");
    if (savedUrl) {
      setProductUrl(savedUrl);
      setIsOpen(true);
      localStorage.removeItem("temp_product_url");
    }
  }, []);

  const handleGenerate = async () => {
    if (!productUrl) return alert("الرجاء وضع رابط المنتج أولاً!");
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert("تم توليد السيناريو بنجاح! الرابط المرسل: " + productUrl);
      setIsOpen(false);
      setProductUrl("");
    }, 2000);
  };

  return (
    <div className="space-y-10 pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">أهلاً بك مجدداً! 👋</h1>
          <p className="text-zinc-500 mt-1">إليك آخر مستجدات حملاتك الإعلانية اليوم.</p>
        </div>
        <button 
          onClick={() => setIsOpen(true)} 
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
        >
          <Plus size={20} />
          إنشاء فيديو جديد
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label} 
            className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 rounded-lg bg-zinc-800 text-zinc-400">
                <stat.icon size={20} />
              </div>
              <span className="text-emerald-500 text-xs font-bold bg-emerald-500/10 px-2 py-1 rounded-md">
                {stat.change}
              </span>
            </div>
            <p className="text-zinc-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Main Content & Sidebar Grid */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Recent Videos */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">الفيديوهات الأخيرة</h2>
            <button className="text-zinc-500 hover:text-white text-sm font-medium transition-colors">عرض الكل</button>
          </div>
          
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-xl">
            {recentVideos.map((video, i) => (
              <div 
                key={video.id}
                className="p-4 flex items-center gap-4 hover:bg-zinc-800/50 transition-all cursor-pointer ${i !== recentVideos.length - 1 ? 'border-b border-zinc-800' : ''}"
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-zinc-800 flex-shrink-0 group">
                  <img src={video.thumbnail} alt="" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                  <PlayCircle className="absolute inset-0 m-auto text-white opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-semibold text-sm">{video.name}</h4>
                  <p className="text-xs text-zinc-500 mt-1">{video.date}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    video.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-blue-500/10 text-blue-500 animate-pulse'
                  }">
                    {video.status === 'Completed' ? 'مكتمل' : 'جاري المعالجة'}
                  </span>
                  <button className="text-zinc-600 hover:text-white"><MoreVertical size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Sidebar Stats & Promo */}
        <div className="space-y-6">
          {/* بلوك أداء الحملات اللي سويتيه */}
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl shadow-xl">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <BarChart3 size={20} className="text-blue-400" />
              أداء الحملات
            </h3>
            <div className="space-y-4">
              <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                <p className="text-zinc-500 text-xs">متوسط ROAS</p>
                <p className="text-2xl font-bold text-emerald-400 mt-1">4.2x</p>
              </div>
              <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                <p className="text-zinc-500 text-xs">إجمالي النقرات</p>
                <p className="text-2xl font-bold text-white mt-1">1,842</p>
              </div>
            </div>
          </div>

          {/* بلوك ترقية الخطة الملون */}
          <div className="bg-blue-600 p-6 rounded-3xl text-white relative overflow-hidden group cursor-pointer shadow-lg shadow-blue-600/20">
            <div className="relative z-10">
              <h3 className="font-bold text-lg mb-1">ترقية الخطة</h3>
              <p className="text-blue-100 text-sm mb-4">توليد فيديوهات غير محدود بدقة 4K.</p>
              <button className="bg-white text-blue-600 px-4 py-2 rounded-xl font-bold text-sm shadow-md hover:scale-105 transition-transform">
                اشترك الآن
              </button>
            </div>
            <CreditCard className="absolute -left-4 -bottom-4 opacity-20 group-hover:rotate-12 transition-transform" size={100} />
          </div>
{/* AI Insights */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <h4 className="text-white font-bold mb-4 flex items-center gap-2">
              <Sparkles size={16} className="text-blue-500" /> نصيحة الذكاء الاصطناعي
            </h4>
            <p className="text-xs text-zinc-400 bg-zinc-950 p-4 rounded-2xl border border-zinc-800 italic leading-relaxed">
              "لاحظنا أن الفيديوهات التي تستخدم <b>'Hook A'</b> تحقق نتائج أفضل بنسبة 22% على تيك توك."
            </p>
          </div>
        </div>
      </div>

      {/* Modal - المربع المنبثق (نفسه حقك بالضبط) */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 text-right" dir="rtl">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-zinc-950 border border-zinc-800 p-8 rounded-[2rem] w-full max-w-md shadow-2xl"
          >
            <h2 className="text-2xl font-bold text-white mb-2">أنشئ فيديو جديد 🎬</h2>
            <p className="text-zinc-400 mb-6 text-sm">ضع رابط المنتج وسيقوم الـ AI بكتابة السيناريو فوراً.</p>
            <input 
              type="text" 
              value={productUrl} 
              onChange={(e) => setProductUrl(e.target.value)}
              placeholder="https://example.com/product"
              className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-white mb-6 focus:ring-2 focus:ring-blue-600 outline-none transition-all"
            />
            <div className="flex gap-3 justify-start flex-row-reverse">
              <button onClick={() => setIsOpen(false)} className="px-4 py-2 text-zinc-400 hover:text-white transition-colors">إلغاء</button>
              <button 
                onClick={handleGenerate}
                disabled={isLoading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-bold transition-all disabled:opacity-50 shadow-lg shadow-blue-600/30"
              >
                {isLoading ? "جاري التوليد... ✨" : "توليد الآن 🚀"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}