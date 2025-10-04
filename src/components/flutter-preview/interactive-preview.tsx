"use client";

import { useState } from "react";
import { DeviceFrame, DeviceSelector } from "./device-frame";
import { FlutterScreenSimulator } from "./flutter-screen-simulator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle, ArrowRight, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface AppConfig {
  appName: string;
  description: string;
  theme: 'light' | 'dark' | 'custom';
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  pages: string[];
  customPages: Array<{name: string; description: string}>;
}

interface AIPreviewData {
  pages: Array<{
    name: string;
    title: string;
    widgets: any[];
    backgroundColor?: string;
    hasAppBar?: boolean;
  }>;
}

interface InteractivePreviewProps {
  config: AppConfig;
  aiPreviewData?: AIPreviewData | null;
  onApprove: () => void;
  onBack: () => void;
}

export function InteractivePreview({ config, aiPreviewData, onApprove, onBack }: InteractivePreviewProps) {
  const [currentScreen, setCurrentScreen] = useState('Splash Screen');
  const [previewDevice, setPreviewDevice] = useState<'mobile' | 'tablet' | 'desktop'>('mobile');
  const [previewTheme, setPreviewTheme] = useState<'light' | 'dark'>('light');

  const allPages = [
    ...config.pages.filter(p => p !== 'Splash Screen'),
    ...config.customPages.map(p => p.name)
  ];

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen);
  };

  const handleToggleTheme = () => {
    setPreviewTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="flex h-screen">
      {/* Left Sidebar - Screen List */}
      <div className="w-80 border-r bg-card">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-2">Interactive Preview</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Navigate through your app screens and test interactions
          </p>
          
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">APP SCREENS</h3>
            <ScrollArea className="h-[calc(100vh-280px)]">
              <div className="space-y-1">
                {allPages.map((page) => (
                  <button
                    key={page}
                    onClick={() => handleNavigate(page)}
                    className={cn(
                      "w-full p-3 rounded-lg text-left transition-all",
                      currentScreen === page
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "bg-card hover:bg-accent"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{page}</span>
                      {currentScreen === page && (
                        <CheckCircle className="h-4 w-4" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>
          
          <div className="mt-6 space-y-3">
            <Button 
              onClick={onApprove}
              className="w-full" 
              size="lg"
            >
              Approve & Generate Project
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              onClick={onBack}
              variant="outline" 
              className="w-full"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Configuration
            </Button>
          </div>
        </div>
      </div>

      {/* Center - Preview Area */}
      <div className="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="p-6 border-b bg-card">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">{config.appName}</h3>
              <p className="text-sm text-muted-foreground">Current Screen: {currentScreen}</p>
            </div>
            <DeviceSelector device={previewDevice} onChange={setPreviewDevice} />
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-center overflow-auto">
          <DeviceFrame device={previewDevice}>
            <FlutterScreenSimulator 
              config={config}
              aiPreviewData={aiPreviewData}
              currentScreen={currentScreen}
              onNavigate={handleNavigate}
              theme={previewTheme}
              onToggleTheme={handleToggleTheme}
            />
          </DeviceFrame>
        </div>
      </div>

      {/* Right Sidebar - Info */}
      <div className="w-96 border-l bg-card p-6 overflow-auto">
        <h3 className="text-lg font-semibold mb-4">Preview Information</h3>
        
        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-sm">App Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div>
              <span className="text-muted-foreground">Name:</span>
              <p className="font-semibold">{config.appName}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Theme:</span>
              <p className="font-semibold capitalize">{previewTheme}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Total Screens:</span>
              <p className="font-semibold">{allPages.length}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-sm">Color Scheme</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Primary</span>
              <div className="flex items-center gap-2">
                <div 
                  className="w-8 h-8 rounded border"
                  style={{ backgroundColor: config.colors.primary }}
                />
                <span className="text-xs font-mono">{config.colors.primary}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Secondary</span>
              <div className="flex items-center gap-2">
                <div 
                  className="w-8 h-8 rounded border"
                  style={{ backgroundColor: config.colors.secondary }}
                />
                <span className="text-xs font-mono">{config.colors.secondary}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Accent</span>
              <div className="flex items-center gap-2">
                <div 
                  className="w-8 h-8 rounded border"
                  style={{ backgroundColor: config.colors.accent }}
                />
                <span className="text-xs font-mono">{config.colors.accent}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Interactive Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Navigate between screens</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Toggle dark/light theme</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Test button interactions</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>View different device sizes</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-xs text-blue-900 dark:text-blue-100">
                💡 <strong>Tip:</strong> This is a simulation of your Flutter app. The actual generated app will have full functionality with real backend integration.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
