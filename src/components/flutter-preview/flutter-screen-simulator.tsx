"use client";

import { useState } from "react";
import { 
  Home, 
  User, 
  Search, 
  Bell, 
  Settings, 
  MessageCircle,
  Grid,
  Info,
  HelpCircle,
  FileText,
  MessageSquare,
  ArrowLeft,
  Menu,
  Sun,
  Moon
} from "lucide-react";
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

interface FlutterScreenSimulatorProps {
  config: AppConfig;
  aiPreviewData?: AIPreviewData | null;
  currentScreen: string;
  onNavigate: (screen: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function FlutterScreenSimulator({ 
  config, 
  aiPreviewData,
  currentScreen, 
  onNavigate,
  theme,
  onToggleTheme
}: FlutterScreenSimulatorProps) {
  const isDark = theme === 'dark';

  const getScreenComponent = () => {
    if (aiPreviewData?.pages) {
      const aiPage = aiPreviewData.pages.find((p) => 
        p.name.toLowerCase() === currentScreen.toLowerCase()
      );
      if (aiPage) {
        return <AIGeneratedScreen page={aiPage} config={config} isDark={isDark} onNavigate={onNavigate} />;
      }
    }

    switch (currentScreen) {
      case 'Splash Screen':
        return <SplashScreen config={config} isDark={isDark} />;
      case 'Onboarding':
        return <OnboardingScreen config={config} isDark={isDark} onNavigate={onNavigate} />;
      case 'Login':
        return <LoginScreen config={config} isDark={isDark} onNavigate={onNavigate} />;
      case 'Register':
        return <RegisterScreen config={config} isDark={isDark} onNavigate={onNavigate} />;
      case 'Home':
        return <HomeScreen config={config} isDark={isDark} onNavigate={onNavigate} />;
      case 'Dashboard':
        return <DashboardScreen config={config} isDark={isDark} onNavigate={onNavigate} />;
      case 'Profile':
        return <ProfileScreen config={config} isDark={isDark} onNavigate={onNavigate} />;
      case 'Search':
        return <SearchScreen config={config} isDark={isDark} onNavigate={onNavigate} />;
      case 'Notifications':
        return <NotificationsScreen config={config} isDark={isDark} onNavigate={onNavigate} />;
      case 'Settings':
        return <SettingsScreen config={config} isDark={isDark} onNavigate={onNavigate} onToggleTheme={onToggleTheme} theme={theme} />;
      case 'Chat':
        return <ChatScreen config={config} isDark={isDark} onNavigate={onNavigate} />;
      case 'About':
        return <AboutScreen config={config} isDark={isDark} onNavigate={onNavigate} />;
      case 'Help & Support':
        return <HelpSupportScreen config={config} isDark={isDark} onNavigate={onNavigate} />;
      case 'Terms & Privacy':
        return <TermsPrivacyScreen config={config} isDark={isDark} onNavigate={onNavigate} />;
      case 'Feedback':
        return <FeedbackScreen config={config} isDark={isDark} onNavigate={onNavigate} />;
      default:
        const customPage = config.customPages.find(p => p.name === currentScreen);
        if (customPage) {
          return <CustomPageScreen config={config} isDark={isDark} onNavigate={onNavigate} page={customPage} />;
        }
        return <HomeScreen config={config} isDark={isDark} onNavigate={onNavigate} />;
    }
  };

  return (
    <div className={cn(
      "w-full h-full transition-colors duration-300",
      isDark ? "bg-gray-950 text-white" : "bg-white text-gray-900"
    )}>
      {getScreenComponent()}
    </div>
  );
}

function SplashScreen({ config, isDark }: { config: AppConfig; isDark: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center h-full" style={{ backgroundColor: config.colors.primary }}>
      <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 animate-pulse">
        <div className="w-16 h-16 rounded-full bg-white/30" />
      </div>
      <h1 className="text-3xl font-bold text-white">{config.appName}</h1>
      <p className="text-white/80 mt-2">Loading...</p>
    </div>
  );
}

function OnboardingScreen({ config, isDark, onNavigate }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="w-48 h-48 rounded-full mb-8" style={{ backgroundColor: `${config.colors.primary}20` }}>
          <div className="w-full h-full flex items-center justify-center text-6xl">👋</div>
        </div>
        <h2 className="text-2xl font-bold mb-4">Welcome to {config.appName}</h2>
        <p className={cn("text-center mb-8", isDark ? "text-gray-400" : "text-gray-600")}>
          {config.description}
        </p>
      </div>
      <div className="p-6 space-y-3">
        <button
          onClick={() => onNavigate('Login')}
          className="w-full py-4 rounded-lg text-white font-semibold"
          style={{ backgroundColor: config.colors.primary }}
        >
          Get Started
        </button>
        <button
          onClick={() => onNavigate('Login')}
          className={cn("w-full py-4 rounded-lg font-semibold", isDark ? "bg-gray-800" : "bg-gray-200")}
        >
          Skip
        </button>
      </div>
    </div>
  );
}

function LoginScreen({ config, isDark, onNavigate }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <h1 className="text-2xl font-bold">{config.appName}</h1>
      </div>
      <div className="flex-1 flex flex-col justify-center p-8">
        <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
        <p className={cn("mb-8", isDark ? "text-gray-400" : "text-gray-600")}>
          Sign in to continue
        </p>
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className={cn(
              "w-full p-4 rounded-lg border",
              isDark ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-300"
            )}
          />
          <input
            type="password"
            placeholder="Password"
            className={cn(
              "w-full p-4 rounded-lg border",
              isDark ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-300"
            )}
          />
          <button
            onClick={() => onNavigate('Home')}
            className="w-full py-4 rounded-lg text-white font-semibold"
            style={{ backgroundColor: config.colors.primary }}
          >
            Sign In
          </button>
          <button
            onClick={() => onNavigate('Register')}
            className={cn("w-full py-4 rounded-lg font-semibold", isDark ? "bg-gray-800" : "bg-gray-200")}
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}

function RegisterScreen({ config, isDark, onNavigate }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 flex items-center gap-4">
        <button onClick={() => onNavigate('Login')}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="text-xl font-bold">Create Account</h1>
      </div>
      <div className="flex-1 flex flex-col justify-center p-8">
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className={cn(
              "w-full p-4 rounded-lg border",
              isDark ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-300"
            )}
          />
          <input
            type="email"
            placeholder="Email"
            className={cn(
              "w-full p-4 rounded-lg border",
              isDark ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-300"
            )}
          />
          <input
            type="password"
            placeholder="Password"
            className={cn(
              "w-full p-4 rounded-lg border",
              isDark ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-300"
            )}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            className={cn(
              "w-full p-4 rounded-lg border",
              isDark ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-300"
            )}
          />
          <button
            onClick={() => onNavigate('Home')}
            className="w-full py-4 rounded-lg text-white font-semibold"
            style={{ backgroundColor: config.colors.primary }}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}

function HomeScreen({ config, isDark, onNavigate }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">{config.appName}</h1>
            <p className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-600")}>Welcome back!</p>
          </div>
          <button onClick={() => onNavigate('Notifications')}>
            <Bell className="h-6 w-6" />
          </button>
        </div>
        <div className="flex gap-4 mb-6">
          <div 
            className="flex-1 p-4 rounded-lg text-white"
            style={{ backgroundColor: config.colors.primary }}
          >
            <h3 className="text-lg font-semibold">Quick Action</h3>
            <p className="text-sm opacity-90">Start something new</p>
          </div>
          <div 
            className="flex-1 p-4 rounded-lg text-white"
            style={{ backgroundColor: config.colors.secondary }}
          >
            <h3 className="text-lg font-semibold">Activity</h3>
            <p className="text-sm opacity-90">View recent</p>
          </div>
        </div>
      </div>
      <div className="flex-1 p-6">
        <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className={cn("p-4 rounded-lg", isDark ? "bg-gray-800" : "bg-gray-50")}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full" style={{ backgroundColor: config.colors.accent }} />
                <div className="flex-1">
                  <h4 className="font-semibold">Item {i}</h4>
                  <p className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-600")}>Description here</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav config={config} isDark={isDark} onNavigate={onNavigate} activeScreen="Home" />
    </div>
  );
}

function DashboardScreen({ config, isDark, onNavigate }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <Menu className="h-6 w-6" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          {['Analytics', 'Reports', 'Users', 'Settings'].map((item, i) => (
            <div 
              key={i}
              className={cn("p-6 rounded-lg", isDark ? "bg-gray-800" : "bg-gray-50")}
              onClick={() => item === 'Settings' ? onNavigate('Settings') : null}
            >
              <Grid className="h-8 w-8 mb-3" style={{ color: config.colors.primary }} />
              <h3 className="font-semibold">{item}</h3>
              <p className={cn("text-sm mt-1", isDark ? "text-gray-400" : "text-gray-600")}>View {item.toLowerCase()}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1" />
      <BottomNav config={config} isDark={isDark} onNavigate={onNavigate} activeScreen="Dashboard" />
    </div>
  );
}

function ProfileScreen({ config, isDark, onNavigate }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Profile</h1>
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full mb-4" style={{ backgroundColor: config.colors.primary }} />
          <h2 className="text-xl font-bold">John Doe</h2>
          <p className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-600")}>john@example.com</p>
        </div>
        <div className="space-y-3">
          {['Edit Profile', 'Preferences', 'Security', 'Privacy'].map((item, i) => (
            <button
              key={i}
              onClick={() => item === 'Preferences' ? onNavigate('Settings') : null}
              className={cn("w-full p-4 rounded-lg text-left", isDark ? "bg-gray-800" : "bg-gray-50")}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1" />
      <BottomNav config={config} isDark={isDark} onNavigate={onNavigate} activeScreen="Profile" />
    </div>
  );
}

function SearchScreen({ config, isDark, onNavigate }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Search</h1>
        <div className={cn("flex items-center gap-3 p-4 rounded-lg border", isDark ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-300")}>
          <Search className="h-5 w-5" />
          <input
            type="text"
            placeholder="Search..."
            className="flex-1 bg-transparent outline-none"
          />
        </div>
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-4">Popular Searches</h2>
          <div className="flex flex-wrap gap-2">
            {['Design', 'Development', 'Marketing', 'Business'].map((tag, i) => (
              <div key={i} className={cn("px-4 py-2 rounded-full", isDark ? "bg-gray-800" : "bg-gray-100")}>
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex-1" />
      <BottomNav config={config} isDark={isDark} onNavigate={onNavigate} activeScreen="Search" />
    </div>
  );
}

function NotificationsScreen({ config, isDark, onNavigate }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 flex items-center gap-4">
        <button onClick={() => onNavigate('Home')}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="text-xl font-bold">Notifications</h1>
      </div>
      <div className="flex-1 p-6">
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className={cn("p-4 rounded-lg", isDark ? "bg-gray-800" : "bg-gray-50")}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full flex-shrink-0" style={{ backgroundColor: config.colors.primary }} />
                <div className="flex-1">
                  <h4 className="font-semibold">Notification {i}</h4>
                  <p className={cn("text-sm mt-1", isDark ? "text-gray-400" : "text-gray-600")}>
                    This is a notification message
                  </p>
                  <p className={cn("text-xs mt-2", isDark ? "text-gray-500" : "text-gray-500")}>2 hours ago</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsScreen({ config, isDark, onNavigate, theme, onToggleTheme }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void; theme: string; onToggleTheme: () => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => onNavigate('Home')}>
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-bold">Settings</h1>
        </div>
        <div className="space-y-4">
          <div className={cn("p-4 rounded-lg flex items-center justify-between", isDark ? "bg-gray-800" : "bg-gray-50")}>
            <div className="flex items-center gap-3">
              {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              <span>Dark Mode</span>
            </div>
            <button
              onClick={onToggleTheme}
              className={cn(
                "w-12 h-6 rounded-full transition-colors",
                isDark ? "bg-blue-600" : "bg-gray-300"
              )}
            >
              <div className={cn(
                "w-5 h-5 rounded-full bg-white transition-transform",
                isDark ? "translate-x-6" : "translate-x-1"
              )} />
            </button>
          </div>
          {['Account', 'Privacy', 'Security', 'Language', 'About'].map((item, i) => (
            <button
              key={i}
              onClick={() => item === 'About' ? onNavigate('About') : null}
              className={cn("w-full p-4 rounded-lg text-left flex items-center justify-between", isDark ? "bg-gray-800" : "bg-gray-50")}
            >
              <span>{item}</span>
              <ArrowLeft className="h-5 w-5 rotate-180" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatScreen({ config, isDark, onNavigate }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 flex items-center gap-4 border-b" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
        <button onClick={() => onNavigate('Home')}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full" style={{ backgroundColor: config.colors.primary }} />
          <h1 className="text-xl font-bold">Chat</h1>
        </div>
      </div>
      <div className="flex-1 p-6 space-y-4">
        <div className="flex justify-start">
          <div className={cn("max-w-[70%] p-3 rounded-lg", isDark ? "bg-gray-800" : "bg-gray-100")}>
            Hello! How can I help you?
          </div>
        </div>
        <div className="flex justify-end">
          <div className="max-w-[70%] p-3 rounded-lg text-white" style={{ backgroundColor: config.colors.primary }}>
            I need some assistance
          </div>
        </div>
      </div>
      <div className={cn("p-4 border-t", isDark ? "border-gray-800" : "border-gray-200")}>
        <div className={cn("flex items-center gap-2 p-3 rounded-lg", isDark ? "bg-gray-800" : "bg-gray-100")}>
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 bg-transparent outline-none"
          />
          <button style={{ color: config.colors.primary }}>
            <MessageCircle className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function AboutScreen({ config, isDark, onNavigate }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 flex items-center gap-4">
        <button onClick={() => onNavigate('Settings')}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="text-xl font-bold">About</h1>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="w-24 h-24 rounded-full mb-6" style={{ backgroundColor: config.colors.primary }} />
        <h2 className="text-2xl font-bold mb-2">{config.appName}</h2>
        <p className={cn("text-center mb-6", isDark ? "text-gray-400" : "text-gray-600")}>
          Version 1.0.0
        </p>
        <p className={cn("text-center max-w-md", isDark ? "text-gray-400" : "text-gray-600")}>
          {config.description}
        </p>
      </div>
    </div>
  );
}

function HelpSupportScreen({ config, isDark, onNavigate }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 flex items-center gap-4">
        <button onClick={() => onNavigate('Home')}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="text-xl font-bold">Help & Support</h1>
      </div>
      <div className="flex-1 p-6 space-y-4">
        {['FAQ', 'Contact Us', 'Report a Bug', 'Feature Request'].map((item, i) => (
          <button
            key={i}
            className={cn("w-full p-4 rounded-lg text-left", isDark ? "bg-gray-800" : "bg-gray-50")}
          >
            <div className="flex items-center gap-3">
              <HelpCircle className="h-5 w-5" style={{ color: config.colors.primary }} />
              <span className="font-semibold">{item}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function TermsPrivacyScreen({ config, isDark, onNavigate }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 flex items-center gap-4">
        <button onClick={() => onNavigate('Home')}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="text-xl font-bold">Terms & Privacy</h1>
      </div>
      <div className="flex-1 p-6 space-y-4">
        <div className={cn("p-4 rounded-lg", isDark ? "bg-gray-800" : "bg-gray-50")}>
          <h3 className="font-semibold mb-2">Terms of Service</h3>
          <p className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-600")}>
            Read our terms of service and user agreement.
          </p>
        </div>
        <div className={cn("p-4 rounded-lg", isDark ? "bg-gray-800" : "bg-gray-50")}>
          <h3 className="font-semibold mb-2">Privacy Policy</h3>
          <p className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-600")}>
            Learn how we protect and use your data.
          </p>
        </div>
      </div>
    </div>
  );
}

function FeedbackScreen({ config, isDark, onNavigate }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 flex items-center gap-4">
        <button onClick={() => onNavigate('Home')}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="text-xl font-bold">Feedback</h1>
      </div>
      <div className="flex-1 p-6">
        <p className={cn("mb-4", isDark ? "text-gray-400" : "text-gray-600")}>
          We'd love to hear your thoughts!
        </p>
        <textarea
          className={cn(
            "w-full p-4 rounded-lg border h-32",
            isDark ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-300"
          )}
          placeholder="Share your feedback..."
        />
        <button
          className="w-full py-4 rounded-lg text-white font-semibold mt-4"
          style={{ backgroundColor: config.colors.primary }}
        >
          Submit Feedback
        </button>
      </div>
    </div>
  );
}

function CustomPageScreen({ config, isDark, onNavigate, page }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void; page: {name: string; description: string} }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 flex items-center gap-4">
        <button onClick={() => onNavigate('Home')}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="text-xl font-bold">{page.name}</h1>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="w-24 h-24 rounded-full mb-6 flex items-center justify-center" style={{ backgroundColor: config.colors.primary }}>
          <FileText className="h-12 w-12 text-white" />
        </div>
        <h2 className="text-xl font-bold mb-4">{page.name}</h2>
        <p className={cn("text-center max-w-md", isDark ? "text-gray-400" : "text-gray-600")}>
          {page.description}
        </p>
      </div>
    </div>
  );
}

function AIGeneratedScreen({ page, config, isDark, onNavigate }: { page: any; config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void }) {
  const renderWidget = (widget: any, index: number) => {
    const key = `widget-${index}`;
    
    switch (widget.type) {
      case 'header':
        return (
          <h2 key={key} className="text-2xl font-bold mb-4" style={{ color: widget.style?.color || config.colors.primary }}>
            {widget.content}
          </h2>
        );
      
      case 'text':
        return (
          <p key={key} className={cn("mb-4", isDark ? "text-gray-300" : "text-gray-700")}>
            {widget.content}
          </p>
        );
      
      case 'button':
        return (
          <button
            key={key}
            className="px-6 py-3 rounded-lg text-white font-semibold mb-4"
            style={{ backgroundColor: widget.style?.backgroundColor || config.colors.primary }}
            onClick={() => widget.action && console.log(widget.action)}
          >
            {widget.content}
          </button>
        );
      
      case 'card':
        return (
          <div
            key={key}
            className={cn(
              "p-4 rounded-lg mb-4 shadow",
              isDark ? "bg-gray-800" : "bg-gray-50"
            )}
          >
            {widget.children?.map((child: any, i: number) => renderWidget(child, i))}
            {!widget.children && <p>{widget.content}</p>}
          </div>
        );
      
      case 'list':
        const items = widget.content?.split(',') || ['Item 1', 'Item 2', 'Item 3'];
        return (
          <div key={key} className="space-y-2 mb-4">
            {items.map((item: string, i: number) => (
              <div
                key={i}
                className={cn(
                  "p-3 rounded-lg",
                  isDark ? "bg-gray-800" : "bg-gray-50"
                )}
              >
                {item.trim()}
              </div>
            ))}
          </div>
        );
      
      case 'grid':
        return (
          <div key={key} className="grid grid-cols-2 gap-4 mb-4">
            {widget.children?.map((child: any, i: number) => (
              <div
                key={i}
                className={cn(
                  "p-4 rounded-lg",
                  isDark ? "bg-gray-800" : "bg-gray-50"
                )}
              >
                {renderWidget(child, i)}
              </div>
            ))}
          </div>
        );
      
      case 'image':
        return (
          <div key={key} className={cn("p-8 rounded-lg mb-4 flex items-center justify-center", isDark ? "bg-gray-800" : "bg-gray-100")}>
            <div className="text-4xl">📷</div>
            {widget.content && <p className="ml-4">{widget.content}</p>}
          </div>
        );
      
      case 'icon':
        return (
          <div key={key} className="flex items-center gap-2 mb-4">
            <div className="text-2xl">✨</div>
            {widget.content && <span>{widget.content}</span>}
          </div>
        );
      
      case 'divider':
        return (
          <hr key={key} className={cn("my-4", isDark ? "border-gray-700" : "border-gray-300")} />
        );
      
      case 'form':
        return (
          <div key={key} className="space-y-3 mb-4">
            <input
              type="text"
              placeholder={widget.content || "Enter text..."}
              className={cn(
                "w-full p-3 rounded-lg border",
                isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-300"
              )}
            />
          </div>
        );
      
      case 'chart':
        return (
          <div key={key} className={cn("p-6 rounded-lg mb-4", isDark ? "bg-gray-800" : "bg-gray-50")}>
            <div className="flex items-end justify-around h-32">
              {[40, 70, 50, 90, 60].map((height, i) => (
                <div
                  key={i}
                  className="w-8 rounded-t"
                  style={{ height: `${height}%`, backgroundColor: config.colors.primary }}
                />
              ))}
            </div>
            {widget.content && <p className="text-center mt-4">{widget.content}</p>}
          </div>
        );
      
      default:
        return <div key={key} className="mb-4">{widget.content}</div>;
    }
  };

  return (
    <div className="flex flex-col h-full">
      {page.hasAppBar !== false && (
        <div className="p-6 flex items-center gap-4" style={{ borderBottom: `1px solid ${isDark ? '#374151' : '#e5e7eb'}` }}>
          <button onClick={() => onNavigate('Home')}>
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-bold">{page.title || page.name}</h1>
        </div>
      )}
      <div className="flex-1 p-6 overflow-auto" style={{ backgroundColor: page.backgroundColor }}>
        {page.widgets?.map((widget: any, index: number) => renderWidget(widget, index))}
      </div>
    </div>
  );
}

function BottomNav({ config, isDark, onNavigate, activeScreen }: { config: AppConfig; isDark: boolean; onNavigate: (screen: string) => void; activeScreen: string }) {
  const navItems = [
    { icon: Home, label: 'Home', screen: 'Home' },
    { icon: Grid, label: 'Dashboard', screen: 'Dashboard' },
    { icon: Search, label: 'Search', screen: 'Search' },
    { icon: User, label: 'Profile', screen: 'Profile' },
  ];

  return (
    <div className={cn("border-t", isDark ? "border-gray-800" : "border-gray-200")}>
      <div className="flex items-center justify-around p-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.screen;
          return (
            <button
              key={item.label}
              onClick={() => onNavigate(item.screen)}
              className="flex flex-col items-center gap-1"
              style={{ color: isActive ? config.colors.primary : undefined }}
            >
              <Icon className="h-6 w-6" />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
