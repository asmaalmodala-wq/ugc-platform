"use client";
import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "../button";
import { Logo } from "../Logo";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-zinc-950/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Logo />
        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-zinc-400 hover:text-white transition-colors text-sm">Features</Link>
          <Link href="#how-it-works" className="text-zinc-400 hover:text-white transition-colors text-sm">How it Works</Link>
          <Link href="#pricing" className="text-zinc-400 hover:text-white transition-colors text-sm">Pricing</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/login" className="text-zinc-400 hover:text-white transition-colors text-sm font-medium">Log in</Link>
          <Button className="bg-white text-black hover:bg-zinc-200 rounded-full px-6">Get Started</Button>
        </div>
      </div>
    </nav>
  );
};