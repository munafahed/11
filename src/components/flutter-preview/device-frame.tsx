"use client";

import { Monitor, Smartphone as SmartphoneIcon, Tablet } from "lucide-react";
import { cn } from "@/lib/utils";

interface DeviceFrameProps {
  device: 'mobile' | 'tablet' | 'desktop';
  children: React.ReactNode;
}

export function DeviceFrame({ device, children }: DeviceFrameProps) {
  const deviceStyles = {
    mobile: "w-[375px] h-[667px]",
    tablet: "w-[768px] h-[1024px]",
    desktop: "w-full h-full"
  };

  if (device === 'desktop') {
    return <div className="w-full h-full">{children}</div>;
  }

  return (
    <div className="flex items-center justify-center p-8">
      <div className={cn(
        "relative bg-gray-900 rounded-[2.5rem] shadow-2xl overflow-hidden border-[14px] border-gray-900",
        deviceStyles[device]
      )}>
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/3 h-6 bg-gray-900 rounded-b-3xl z-10 flex items-center justify-center gap-2">
          <div className="w-12 h-1 bg-gray-700 rounded-full" />
        </div>
        
        <div className="w-full h-full bg-white dark:bg-gray-950 overflow-auto relative">
          {children}
        </div>
      </div>
    </div>
  );
}

interface DeviceSelectorProps {
  device: 'mobile' | 'tablet' | 'desktop';
  onChange: (device: 'mobile' | 'tablet' | 'desktop') => void;
}

export function DeviceSelector({ device, onChange }: DeviceSelectorProps) {
  return (
    <div className="flex gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
      <button
        onClick={() => onChange('mobile')}
        className={cn(
          "p-2 rounded flex items-center gap-2 transition-colors",
          device === 'mobile' 
            ? "bg-white dark:bg-gray-700 shadow" 
            : "hover:bg-gray-200 dark:hover:bg-gray-700"
        )}
      >
        <SmartphoneIcon className="h-4 w-4" />
        <span className="text-sm">Mobile</span>
      </button>
      <button
        onClick={() => onChange('tablet')}
        className={cn(
          "p-2 rounded flex items-center gap-2 transition-colors",
          device === 'tablet' 
            ? "bg-white dark:bg-gray-700 shadow" 
            : "hover:bg-gray-200 dark:hover:bg-gray-700"
        )}
      >
        <Tablet className="h-4 w-4" />
        <span className="text-sm">Tablet</span>
      </button>
      <button
        onClick={() => onChange('desktop')}
        className={cn(
          "p-2 rounded flex items-center gap-2 transition-colors",
          device === 'desktop' 
            ? "bg-white dark:bg-gray-700 shadow" 
            : "hover:bg-gray-200 dark:hover:bg-gray-700"
        )}
      >
        <Monitor className="h-4 w-4" />
        <span className="text-sm">Desktop</span>
      </button>
    </div>
  );
}
