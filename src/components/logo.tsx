import { Film, Camera, Video, Clapperboard } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {/* Film reel with coffee colors */}
      <div className="relative">
        {/* Outer film reel circle */}
        <div className="h-8 w-8 rounded-full border-2 border-amber-700 flex items-center justify-center">
          {/* Inner circle with perforations */}
          <div className="h-5 w-5 rounded-full border border-amber-600 flex items-center justify-center">
            {/* Center dot */}
            <div className="h-2 w-2 rounded-full bg-amber-700"></div>
          </div>
        </div>
        
        {/* Film strip extensions */}
        <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-2 bg-amber-700"></div>
        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-2 bg-amber-700"></div>
        <div className="absolute top-1/2 -left-1 transform -translate-y-1/2 w-2 h-1 bg-amber-700"></div>
        <div className="absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-1 bg-amber-700"></div>
        
        {/* Small camera icon in center */}
        <Camera className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-3 w-3 text-amber-100" />
      </div>
      
      {/* Text with coffee theme */}
      <h1 className="font-headline text-2xl font-bold bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 bg-clip-text text-transparent">
        CineMat AI
      </h1>
      
      {/* Optional: Small subtitle */}
      <span className="text-xs font-medium text-amber-600 hidden md:inline-block">
        Powered by Opal
      </span>
    </div>
  );
}