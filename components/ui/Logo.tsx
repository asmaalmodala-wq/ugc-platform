import Link from "next/link";
import { Sparkles } from "lucide-react";

export const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-500 transition-colors">
        <Sparkles className="text-white size-5" />
      </div>
      <span className="text-white font-bold text-xl tracking-tight">
        AdGen
      </span>
    </Link>
  );
};