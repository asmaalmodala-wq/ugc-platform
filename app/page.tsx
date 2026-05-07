"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {Navbar} from "../components/ui/layout/Navbar";
import { Button } from "../components/ui/button";
import { 
  Sparkles, 
  Video, 
  Zap, 
  Target, 
  ArrowRight, 
  Play, 
  CheckCircle2, 
  BarChart3, 
  Globe 
} from "lucide-react";

// --- Components ---


const FeatureCard = ({ icon: Icon, title, description }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-blue-500/30 transition-all shadow-2xl"
  >
    <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6">
      <Icon className="text-blue-500 size-6" />
    </div>
    <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
    <p className="text-zinc-400 leading-relaxed">{description}</p>
  </motion.div>
);

// --- Main Page ---

export default function LandingPage() {
  const [productUrl, setProductUrl] = useState("");
  const router = useRouter();
  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-blue-500/30">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-6 overflow-hidden">
          {/* Background Glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-blue-600/10 blur-[120px] rounded-full -z-10" />
          
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6 inline-block">
                Powered by Gemini 1.5 Pro & Kling AI
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent leading-[1.1]">
                Turn Product Links into <br /> High-Converting UGC Ads
              </h1>
              <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                Our AI analyzes your product, writes a professional script, and generates a studio-quality UGC video in minutes. 10x your ROAS with zero effort.
              </p>
            </motion.div>

            {/* Teaser Input */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-2xl mx-auto p-2 rounded-2xl bg-zinc-900 border border-white/10 flex flex-col md:flex-row gap-2 shadow-2xl"
            >
             <input 
  type="text" 
  placeholder="Paste your product URL (Shopify, Amazon, etc.)"
  value={productUrl}
  onChange={(e) => setProductUrl(e.target.value)}
  className="flex-1 bg-transparent px-4 py-3 outline-none text-zinc-300 placeholder:text-zinc-500"
/>
<button 
 onClick={() => {
  if (productUrl) {
    localStorage.setItem("temp_product_url", productUrl); // يحفظ الرابط
    router.push("/dashboard"); // يروح للداشبورد (Clerk بيمسكه هنا ويسجله دخول)
  } else {
    alert("الرجاء وضع رابط المنتج أولاً!");
  }
}}
  className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-lg font-medium transition-all flex items-center gap-2"

>
  Generate Ad <ArrowRight size={18} />
</button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-12 flex flex-wrap justify-center gap-8 grayscale opacity-50"
            >
              {/* Mock logos for social proof */}
              <span className="text-xl font-bold italic tracking-tighter">Meta Ads</span>
              <span className="text-xl font-bold italic tracking-tighter">TikTok</span>
              <span className="text-xl font-bold italic tracking-tighter">Shopify</span>
              <span className="text-xl font-bold italic tracking-tighter">Snapchat</span>
            </motion.div>
          </div>
        </section>

        {/* Video Preview Section */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto rounded-3xl overflow-hidden border border-white/5 bg-zinc-900 shadow-[0_0_50px_rgba(37,99,235,0.1)] relative group">
            <div className="aspect-video bg-zinc-800 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="z-10 w-20 h-20 bg-white text-black rounded-full flex items-center justify-center shadow-2xl"
              >
                <Play fill="black" size={32} className="ml-1" />
              </motion.button>
              <div className="absolute bottom-8 left-8 text-left z-10">
                <p className="text-white font-bold text-xl">See AdGen AI in Action</p>
                <p className="text-zinc-400">Watch how we generated this ad for a skincare brand.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold mb-4">Everything you need to scale</h2>
              <p className="text-zinc-400 max-w-xl mx-auto">Our platform handles the entire production pipeline from product analysis to ad deployment.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={Target}
                title="AI Product Analysis"
                description="Our AI scans your URL to extract key benefits, pain points, and target audience data instantly."
              />
              <FeatureCard 
                icon={Video}
                title="Professional UGC Scripts"
                description="No more writer's block. Get high-converting scripts with proven Hooks, Bodies, and CTAs."
              />
              <FeatureCard 
                icon={Zap}
                title="Instant AI Generation"
                description="Using top-tier video AI, we generate realistic avatars and visuals that look like real creators."
              />
              <FeatureCard 
                icon={BarChart3}
                title="Analytics & Tracking"
                description="Connect your Meta/TikTok accounts to track ROAS, CPA, and Clicks directly in our dashboard."
              />
              <FeatureCard 
                icon={Globe}
                title="Multi-Platform Export"
                description="Automatically format your videos for TikTok, Instagram Reels, and Snapchat Ads with one click."
              />
              <FeatureCard 
                icon={CheckCircle2}
                title="A/B Testing Variations"
                description="Generate 5 different hooks for each video to test which one performs better for your brand."
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6">
          <div className="max-w-5xl mx-auto rounded-[40px] bg-gradient-to-br from-blue-600 to-purple-700 p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-10 opacity-20 transform translate-x-10 -translate-y-10">
              <Sparkles size={200} />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 relative z-10 leading-tight">
              Ready to automate your <br /> content creation?
            </h2>
            <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto relative z-10">
              Join 500+ e-commerce brands using AdGen AI to lower their customer acquisition costs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <button
onClick={() => router.push("/dashboard")}
className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold"
>
  Create My First Video
</button>
              <Link 
                href="/pricing" 
                className="bg-blue-700/30 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700/50 transition-all"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <Sparkles className="text-white size-4" />
            </div>
            <span className="text-white font-bold tracking-tight">AdGen AI</span>
          </div>
          
          <div className="flex gap-8 text-zinc-500 text-sm">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Contact Us</Link>
          </div>

          <p className="text-zinc-600 text-sm">
            © {new Date().getFullYear()} AdGen AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
