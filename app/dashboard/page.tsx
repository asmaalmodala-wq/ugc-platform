"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Plus, Video, TrendingUp, Users, 
  ExternalLink, MoreVertical, PlayCircle, CreditCard, Megaphone, Sparkles
} from "lucide-react";
import { Navbar } from "../../components/ui/layout/Navbar";
​import { Button } from "../../components/ui/button";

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
    setProductUrl(savedUrl); // يعبي الرابط
    setIsOpen(true);         // يفتح المربع تلقائياً
    localStorage.removeItem("temp_product_url"); // ينظف الذاكرة
  }
}, []);
const handleGenerate = async () => {
  if (!productUrl) return alert("الرجاء وضع رابط المنتج أولاً!");
  
  setIsLoading(true);
  
  // بنجرب الحين تأخير بسيط عشان نشوف حركة الزر
  setTimeout(() => {
    setIsLoading(false);
    alert("تم توليد السيناريو بنجاح! الرابط المرسل: " + productUrl);
    setIsOpen(false);
    setProductUrl(""); // تصفير المربع بعد الإغلاق
  }, 2000);
};
    return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Welcome back, Alex!</h1>
          <p className="text-zinc-500 mt-1">Here is what's happening with your ads today.</p>
        </div>
        <button onClick={() => setIsOpen(true)} className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20 active:scale-95">
          <Plus size={20} />
          Create New Video
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Videos List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Recent Generations</h2>
            <button className="text-zinc-500 hover:text-white text-sm font-medium transition-colors">View All</button>
          </div>
          
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-xl">
            {recentVideos.map((video, i) => (
              <div 
                key={video.id}
                className={`p-4 flex items-center gap-4 hover:bg-zinc-800/50 transition-all cursor-pointer ${i !== recentVideos.length - 1 ? 'border-b border-zinc-800' : ''}`}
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
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    video.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-blue-500/10 text-blue-500 animate-pulse'
                  }`}>
                    {video.status}
                  </span>
                  <button className="text-zinc-600 hover:text-white"><MoreVertical size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Promotion / Campaign Quick Launch */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">Active Campaigns</h2>
          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-6 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
              <Megaphone size={120} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 relative z-10">Meta Ads Integration</h3>
            <p className="text-blue-100 text-sm mb-6 relative z-10 leading-relaxed">
              You have 3 campaigns running. Your average ROAS is 15% higher than last month.
            </p>
            <button className="w-full bg-white text-blue-600 font-bold py-3 rounded-xl flex items-center justify-center gap-2 relative z-10 hover:bg-zinc-100 transition-all">
              Manage Campaigns <ExternalLink size={16} />
            </button>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <h4 className="text-white font-bold mb-4 flex items-center gap-2">
              <Sparkles size={16} className="text-blue-500" /> AI Insights
            </h4>
            <div className="space-y-3">
              <p className="text-xs text-zinc-400 bg-zinc-950 p-3 rounded-xl border border-zinc-800 italic">
                "We noticed that videos with <b>'Hook A'</b> are getting 22% more clicks on TikTok. Try using more emotional hooks."
              </p>
            </div>
          </div>
        </div>

      </div>
    {isOpen && (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 text-right" dir="rtl">
    <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-3xl w-full max-w-md shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-2 font-sans">أنشئ فيديو جديد 🎬</h2>
      <p className="text-zinc-400 mb-6 text-sm">ضع رابط المنتج وسيقوم الـ AI بكتابة السيناريو فوراً.</p>
      
      <input 
  type="text" 
  value={productUrl} 
  onChange={(e) => setProductUrl(e.target.value)}
  placeholder="https://example.com/product"
  className="w-full bg-zinc-900 border border-zinc-800 p-3 rounded-xl text-white"
/>
      <div className="flex gap-3 justify-start flex-row-reverse">
        <button 
  onClick={() => setIsOpen(false)} 
  className="px-4 py-2 text-zinc-400 hover:text-white transition-colors"
>
  إلغاء
</button>

<button 
  onClick={handleGenerate}
  disabled={isLoading}
  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-bold transition-all disabled:opacity-50"
>
  {isLoading ? "جاري التوليد... ✨" : "توليد الآن 🚀"}
</button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}