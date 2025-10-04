"use client";

import { useState, useRef, type ChangeEvent, useCallback, useEffect } from "react";
import JSZip from "jszip";
import { 
  Home, 
  FolderOpen, 
  Smartphone, 
  Palette, 
  Upload,
  CheckSquare,
  Layers,
  Loader2,
  Download,
  Sparkles,
  Plus,
  X,
  Eye,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Play,
  Zap,
  Code,
  Settings,
  Save,
  RefreshCw,
  Monitor,
  Edit3,
  FileText,
  Database,
  Shield,
  Globe,
  Cpu,
  Paintbrush,
  Layout,
  Smartphone as SmartphoneIcon,
  Tablet,
  Laptop,
  ChevronDown,
  ChevronUp,
  Info,
  AlertCircle,
  Star,
  Wand2
} from "lucide-react";
import { InteractivePreview } from "@/components/flutter-preview/interactive-preview";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface CustomPage {
  name: string;
  description: string;
  type: 'standard' | 'custom';
}

interface GeneratedProject {
  files: Array<{path: string; content: string}>;
  previewApproved?: boolean;
  projectId?: string;
  previewUrl?: string;
}

interface AppConfig {
  appName: string;
  description: string;
  category: string;
  targetAudience: string;
  theme: 'light' | 'dark' | 'custom';
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  pages: string[];
  customPages: CustomPage[];
  features: {
    firebase: boolean;
    supabaseDb: boolean;
    offlineMode: boolean;
    pushNotifications: boolean;
    analytics: boolean;
    crashReporting: boolean;
    socialLogin: boolean;
    paymentIntegration: boolean;
    geolocation: boolean;
    camera: boolean;
    fileUpload: boolean;
    darkMode: boolean;
    multiLanguage: boolean;
    biometricAuth: boolean;
  };
  architecture: {
    stateManagement: 'riverpod' | 'bloc' | 'provider' | 'getx';
    navigation: 'go_router' | 'auto_route' | 'navigator';
    networking: 'dio' | 'http' | 'chopper';
    database: 'hive' | 'sqflite' | 'drift' | 'isar';
  };
  deployment: {
    platforms: string[];
    buildType: 'debug' | 'release';
    minSdkVersion: number;
    targetSdkVersion: number;
  };
}

const availablePages = [
  'Splash Screen',
  'Onboarding',
  'Login',
  'Register', 
  'Home',
  'Profile',
  'Settings',
  'Chat',
  'Notifications',
  'Search',
  'Dashboard',
  'About',
  'Help & Support',
  'Terms & Privacy',
  'Feedback'
];

const appCategories = [
  'Business & Productivity',
  'Social & Communication',
  'E-commerce & Shopping',
  'Health & Fitness',
  'Education & Learning',
  'Entertainment & Media',
  'Travel & Navigation',
  'Finance & Banking',
  'Food & Delivery',
  'Utilities & Tools',
  'Games & Recreation',
  'News & Information'
];

const targetAudiences = [
  'General Public',
  'Business Professionals',
  'Students & Educators',
  'Healthcare Workers',
  'Developers & Tech',
  'Parents & Families',
  'Seniors (55+)',
  'Young Adults (18-35)',
  'Teenagers (13-18)',
  'Children (Under 13)'
];

const sidebarItems = [
  { icon: Home, label: 'Dashboard', active: true },
  { icon: FolderOpen, label: 'My Projects' },
  { icon: Settings, label: 'Settings' }
];

export default function EnhancedProfessionalDashboard() {
  const [currentStep, setCurrentStep] = useState<'configure' | 'preview' | 'generate' | 'edit' | 'complete'>('configure');
  const [appConfig, setAppConfig] = useState<AppConfig>({
    appName: '',
    description: '',
    category: '',
    targetAudience: '',
    theme: 'light',
    colors: {
      primary: '#667EEA',
      secondary: '#4F46E5',
      accent: '#06B6D4'
    },
    pages: ['Splash Screen', 'Home'],
    customPages: [],
    features: {
      firebase: false,
      supabaseDb: false,
      offlineMode: false,
      pushNotifications: false,
      analytics: false,
      crashReporting: false,
      socialLogin: false,
      paymentIntegration: false,
      geolocation: false,
      camera: false,
      fileUpload: false,
      darkMode: true,
      multiLanguage: false,
      biometricAuth: false
    },
    architecture: {
      stateManagement: 'riverpod',
      navigation: 'go_router',
      networking: 'dio',
      database: 'hive'
    },
    deployment: {
      platforms: ['android'],
      buildType: 'debug',
      minSdkVersion: 21,
      targetSdkVersion: 34
    }
  });
  
  const [appIcon, setAppIcon] = useState<File | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<GeneratedProject | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [buildResult, setBuildResult] = useState<{success: boolean, projectId: string, previewUrl: string, message: string} | null>(null);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [currentGenerationStep, setCurrentGenerationStep] = useState('');
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [fileContent, setFileContent] = useState<string>('');
  const [previewDevice, setPreviewDevice] = useState<'mobile' | 'tablet' | 'desktop'>('mobile');
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [aiPreviewData, setAiPreviewData] = useState<{pages: Array<{name: string; title: string; widgets: any[]; backgroundColor?: string; hasAppBar?: boolean}>} | null>(null);
  const [isGeneratingPreview, setIsGeneratingPreview] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Enhanced configuration handlers
  const handleAppConfigChange = useCallback((key: keyof AppConfig, value: any) => {
    setAppConfig(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleNestedConfigChange = useCallback((section: keyof AppConfig, key: string, value: any) => {
    setAppConfig(prev => ({
      ...prev,
      [section]: {
        ...(prev[section] as any),
        [key]: value
      }
    }));
  }, []);

  const handleFeatureToggle = useCallback((feature: keyof AppConfig['features']) => {
    setAppConfig(prev => ({
      ...prev,
      features: {
        ...prev.features,
        [feature]: !prev.features[feature]
      }
    }));
  }, []);

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setAppIcon(file);
  };

  const handleCustomPageAdd = async () => {
    const pageName = prompt('Enter page name:');
    const pageDescription = prompt('Describe this page:');
    
    if (pageName && pageDescription) {
      setIsValidating(true);
      setError(null);
      setSuccessMessage(null);
      
      try {
        const response = await fetch('/api/validate-description', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            description: pageDescription,
            type: 'page'
          }),
        });

        const result = await response.json();
        
        if (result.success && result.validation) {
          if (result.validation.accepted) {
            setAppConfig(prev => ({
              ...prev,
              customPages: [...prev.customPages, { name: pageName, description: pageDescription, type: 'custom' }]
            }));
            setSuccessMessage(`Page "${pageName}" added successfully!`);
            setTimeout(() => setSuccessMessage(null), 3000);
          } else {
            setError(result.validation.reason || 'Please describe your page in more detail.');
            if (result.validation.suggestions && result.validation.suggestions.length > 0) {
              setError(prev => prev + '\n\nSuggestions:\n' + result.validation.suggestions.map((s: string) => `• ${s}`).join('\n'));
            }
          }
        } else {
          throw new Error('Validation failed');
        }
        
      } catch (err) {
        setError('Could not validate page description. Please try again.');
      } finally {
        setIsValidating(false);
      }
    }
  };

  const handleCustomPageRemove = (index: number) => {
    setAppConfig(prev => ({
      ...prev,
      customPages: prev.customPages.filter((_, i) => i !== index)
    }));
  };

  const handlePageToggle = (page: string) => {
    setAppConfig(prev => ({
      ...prev,
      pages: prev.pages.includes(page)
        ? prev.pages.filter(p => p !== page)
        : [...prev.pages, page]
    }));
  };

  const buildEnhancedPrompt = (): string => {
    return `Create a complete, professional Flutter project with the following comprehensive specifications:

**App Information:**
- App Name: ${appConfig.appName}
- Category: ${appConfig.category}
- Target Audience: ${appConfig.targetAudience}
- Description: ${appConfig.description}

**Architecture & Technical Stack:**
- State Management: ${appConfig.architecture.stateManagement}
- Navigation: ${appConfig.architecture.navigation}
- Networking: ${appConfig.architecture.networking}
- Local Database: ${appConfig.architecture.database}
- Flutter SDK: >=3.2.0 <4.0.0
- Android v2 Embedding (Required)

**Design Requirements:**
- Theme: ${appConfig.theme} theme with Material 3 design system
- Primary Color: ${appConfig.colors.primary}
- Secondary Color: ${appConfig.colors.secondary}  
- Accent Color: ${appConfig.colors.accent}
- Modern, responsive UI with smooth animations
- Professional design patterns and micro-interactions
- Accessibility compliance (WCAG 2.1 AA)

**App Icon:**
${appIcon ? `- Custom app icon provided (${appIcon.name}) - integrate into assets/icons/ folder and reference in pubspec.yaml` : '- Generate default app icon and configure properly'}

**Core Features to Implement:**
${Object.entries(appConfig.features)
  .filter(([_, enabled]) => enabled)
  .map(([feature, _]) => {
    const featureDescriptions = {
      firebase: '- Complete Firebase integration (Authentication, Firestore, Storage, Analytics, Crashlytics)',
      supabaseDb: '- Supabase Database integration with real-time subscriptions',
      offlineMode: '- Offline mode with local caching and sync capabilities',
      pushNotifications: '- Push notifications with Firebase Cloud Messaging',
      analytics: '- Analytics tracking with Firebase Analytics or custom solution',
      crashReporting: '- Crash reporting with Firebase Crashlytics',
      socialLogin: '- Social login (Google, Facebook, Apple) integration',
      paymentIntegration: '- Payment processing with Stripe or similar',
      geolocation: '- Location services and maps integration',
      camera: '- Camera functionality with image capture and processing',
      fileUpload: '- File upload and management capabilities',
      darkMode: '- Dark/Light theme switching with system preference detection',
      multiLanguage: '- Internationalization (i18n) support for multiple languages',
      biometricAuth: '- Biometric authentication (fingerprint, face recognition)'
    };
    return featureDescriptions[feature as keyof typeof featureDescriptions] || `- ${feature} integration`;
  }).join('\n')}

**Standard Pages to Generate:**
${appConfig.pages.map(page => `- ${page} page (create fully functional page with proper navigation, state management, and interactive elements)`).join('\n')}

**Custom Pages to Generate:**
${appConfig.customPages.map(page => `- ${page.name} page: ${page.description} (implement according to description with proper UI, functionality, and integration)`).join('\n')}

**Deployment Configuration:**
- Target Platforms: ${appConfig.deployment.platforms.join(', ')}
- Build Type: ${appConfig.deployment.buildType}
- Min SDK Version: ${appConfig.deployment.minSdkVersion}
- Target SDK Version: ${appConfig.deployment.targetSdkVersion}
- Android v2 Embedding (REQUIRED)

**Technical Requirements:**
- Complete Flutter project structure with proper folder organization
- Clean Architecture pattern (presentation, domain, data layers)
- Comprehensive error handling and logging
- Unit tests, widget tests, and integration tests
- CI/CD configuration files
- Documentation (README.md, API docs, code comments)
- Performance optimization and memory management
- Security best practices implementation
- Code generation setup (build_runner, json_serializable)
- Proper dependency injection
- Environment configuration (dev, staging, prod)

**Android v2 Embedding Requirements (CRITICAL):**
- AndroidManifest.xml must include: <meta-data android:name="flutterEmbedding" android:value="2" />
- MainActivity must extend FlutterActivity from io.flutter.embedding.android.FlutterActivity
- Remove any references to io.flutter.app.FlutterApplication
- Use modern Android Gradle Plugin (8.1.2+) and Kotlin (1.9.10+)
- Ensure compileSdk 34 and targetSdk 34

**Code Quality Standards:**
- Follow Flutter/Dart style guide
- Implement proper null safety
- Use meaningful variable and function names
- Add comprehensive documentation
- Implement proper exception handling
- Follow SOLID principles
- Use design patterns appropriately

**Important:** Generate a complete, production-ready Flutter application that follows modern development practices, includes comprehensive testing, and is ready for deployment to app stores. All code must be functional, well-documented, and follow industry best practices.`;
  };

  const simulateGenerationProgress = () => {
    const steps = [
      'Analyzing requirements...',
      'Setting up project structure...',
      'Generating core architecture...',
      'Creating UI components...',
      'Implementing business logic...',
      'Setting up state management...',
      'Configuring navigation...',
      'Adding feature integrations...',
      'Generating tests...',
      'Optimizing performance...',
      'Finalizing project...'
    ];

    let currentStepIndex = 0;
    const interval = setInterval(() => {
      if (currentStepIndex < steps.length) {
        setCurrentGenerationStep(steps[currentStepIndex]);
        setGenerationProgress((currentStepIndex + 1) * (100 / steps.length));
        currentStepIndex++;
      } else {
        clearInterval(interval);
      }
    }, 2000);

    return interval;
  };

  const generateAIPreview = async () => {
    setIsGeneratingPreview(true);
    setError(null);
    
    try {
      const response = await fetch('/api/generate-preview', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appConfig),
      });

      if (!response.ok) {
        throw new Error('Failed to generate AI preview');
      }

      const result = await response.json();
      
      if (result.success && result.preview) {
        setAiPreviewData(result.preview);
        setCurrentStep('preview');
      } else {
        throw new Error(result.error || 'Failed to generate preview');
      }
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred generating preview');
    } finally {
      setIsGeneratingPreview(false);
    }
  };

  const handlePreviewApp = async () => {
    if (!appConfig.appName.trim() || !appConfig.description.trim()) {
      setError('Please provide app name and description');
      return;
    }

    setIsValidating(true);
    setError(null);
    setSuccessMessage(null);
    
    try {
      const response = await fetch('/api/validate-description', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          description: appConfig.description,
          type: 'app'
        }),
      });

      const result = await response.json();
      
      if (result.success && result.validation) {
        if (result.validation.accepted) {
          setSuccessMessage('Description validated! Generating preview...');
          setTimeout(() => setSuccessMessage(null), 2000);
          await generateAIPreview();
        } else {
          setError(result.validation.reason || 'Please describe your app in more detail.');
          if (result.validation.suggestions && result.validation.suggestions.length > 0) {
            setError(prev => prev + '\n\nSuggestions:\n' + result.validation.suggestions.map((s: string) => `• ${s}`).join('\n'));
          }
        }
      } else {
        throw new Error('Validation failed');
      }
      
    } catch (err) {
      setError('Could not validate app description. Please try again.');
    } finally {
      setIsValidating(false);
    }
  };

  const handleApprovePreview = async () => {
    setCurrentStep('generate');
    await generateApp(true);
  };

  const generateApp = async (previewApproved: boolean = false) => {
    setIsGenerating(true);
    setError(null);
    setGeneratedResult(null);
    setGenerationProgress(0);
    setCurrentGenerationStep('Initializing...');

    const progressInterval = simulateGenerationProgress();

    try {
      const prompt = buildEnhancedPrompt();
      
      const response = await fetch('/api/generate-app', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: prompt
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate app');
      }

      const result = await response.json();
      
      if (result.success && result.files) {
        setGeneratedResult({ 
          files: result.files,
          previewApproved: previewApproved 
        });
        setCurrentStep('edit');
        setGenerationProgress(100);
        setCurrentGenerationStep('Generation complete!');
      } else {
        throw new Error(result.error || 'Failed to generate complete app');
      }
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setCurrentStep('configure');
    } finally {
      clearInterval(progressInterval);
      setIsGenerating(false);
    }
  };

  const handleBuildProject = async () => {
    if (!generatedResult || !generatedResult.files || generatedResult.files.length === 0) {
      setError('No generated project to build');
      return;
    }

    try {
      setIsGenerating(true);
      const response = await fetch('/api/build-flutter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          files: generatedResult.files,
          projectName: appConfig.appName
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setBuildResult(result);
        setGeneratedResult(prev => prev ? {
          ...prev,
          projectId: result.projectId,
          previewUrl: result.previewUrl
        } : null);
        setCurrentStep('complete');
      } else {
        throw new Error(result.details || 'Failed to build project');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Build failed');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFileSelect = (filePath: string) => {
    const file = generatedResult?.files.find(f => f.path === filePath);
    if (file) {
      setSelectedFile(filePath);
      setFileContent(file.content);
    }
  };

  const handleFileContentChange = (newContent: string) => {
    setFileContent(newContent);
    if (generatedResult && selectedFile) {
      const updatedFiles = generatedResult.files.map(file => 
        file.path === selectedFile ? { ...file, content: newContent } : file
      );
      setGeneratedResult({ ...generatedResult, files: updatedFiles });
    }
  };

  const handleSaveFile = () => {
    if (generatedResult && selectedFile) {
      const updatedFiles = generatedResult.files.map(file => 
        file.path === selectedFile ? { ...file, content: fileContent } : file
      );
      setGeneratedResult({ ...generatedResult, files: updatedFiles });
      // Show success message
      setError(null);
    }
  };

  const handleDownload = async () => {
    if (!generatedResult || !generatedResult.files || generatedResult.files.length === 0) {
      alert('No files available for download');
      return;
    }

    try {
      const zip = new JSZip();
      
      generatedResult.files.forEach(file => {
        zip.file(file.path, file.content);
      });

      const zipBlob = await zip.generateAsync({ type: "blob" });
      
      const element = document.createElement("a");
      element.href = URL.createObjectURL(zipBlob);
      element.download = `${appConfig.appName || 'Flutter'}-Project-${Date.now()}.zip`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      
      URL.revokeObjectURL(element.href);
    } catch (error) {
      console.error("Download error:", error);
      alert('Error preparing download');
    }
  };

  const handleStartOver = () => {
    setCurrentStep('configure');
    setGeneratedResult(null);
    setBuildResult(null);
    setError(null);
    setSelectedFile(null);
    setFileContent('');
    setGenerationProgress(0);
    setCurrentGenerationStep('');
  };

  const renderConfigurationStep = () => (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      {/* Configuration Form */}
      <div className="xl:col-span-2 space-y-6">
        {/* Basic Information */}
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="appName">App Name *</Label>
                <Input
                  id="appName"
                  placeholder="Enter your app name"
                  value={appConfig.appName}
                  onChange={(e) => handleAppConfigChange('appName', e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="category">Category *</Label>
                <Select value={appConfig.category} onValueChange={(value) => handleAppConfigChange('category', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {appCategories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label htmlFor="targetAudience">Target Audience</Label>
              <Select value={appConfig.targetAudience} onValueChange={(value) => handleAppConfigChange('targetAudience', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select target audience" />
                </SelectTrigger>
                <SelectContent>
                  {targetAudiences.map(audience => (
                    <SelectItem key={audience} value={audience}>{audience}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="description">App Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe your app in detail. What should it do? Who is it for? What features should it have? Be as specific as possible for better results."
                value={appConfig.description}
                onChange={(e) => handleAppConfigChange('description', e.target.value)}
                className="min-h-32 resize-none mt-1"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Tip: The more detailed your description, the better the generated app will be.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Design & Styling */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5" />
              Design & Styling
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Theme</Label>
                <Select value={appConfig.theme} onValueChange={(value: 'light' | 'dark' | 'custom') => handleAppConfigChange('theme', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light Theme</SelectItem>
                    <SelectItem value="dark">Dark Theme</SelectItem>
                    <SelectItem value="custom">Custom Theme</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label>App Icon</Label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  ref={fileInputRef}
                  className="hidden"
                />
                <Button
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full mt-1"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  {appIcon ? appIcon.name : 'Upload App Icon'}
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              {(['primary', 'secondary', 'accent'] as const).map((colorType) => (
                <div key={colorType}>
                  <Label className="capitalize">{colorType} Color</Label>
                  <div className="flex items-center gap-3 mt-1">
                    <input
                      type="color"
                      value={appConfig.colors[colorType]}
                      onChange={(e) => handleNestedConfigChange('colors', colorType, e.target.value)}
                      className="w-12 h-10 rounded-lg border border-gray-300 cursor-pointer"
                    />
                    <span className="font-mono text-sm text-gray-600">
                      {appConfig.colors[colorType]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckSquare className="w-5 h-5" />
              Features & Integrations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(appConfig.features).map(([feature, enabled]) => {
                const featureLabels = {
                  firebase: 'Firebase Suite',
                  supabaseDb: 'Supabase Database',
                  offlineMode: 'Offline Mode',
                  pushNotifications: 'Push Notifications',
                  analytics: 'Analytics',
                  crashReporting: 'Crash Reporting',
                  socialLogin: 'Social Login',
                  paymentIntegration: 'Payment Integration',
                  geolocation: 'Geolocation',
                  camera: 'Camera',
                  fileUpload: 'File Upload',
                  darkMode: 'Dark Mode',
                  multiLanguage: 'Multi-Language',
                  biometricAuth: 'Biometric Auth'
                };
                
                return (
                  <div key={feature} className="flex items-center space-x-2">
                    <Checkbox
                      id={feature}
                      checked={enabled}
                      onCheckedChange={() => handleFeatureToggle(feature as keyof AppConfig['features'])}
                    />
                    <Label htmlFor={feature} className="text-sm font-medium">
                      {featureLabels[feature as keyof typeof featureLabels]}
                    </Label>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Pages */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="w-5 h-5" />
              Pages & Screens
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="text-sm font-medium mb-3">Standard Pages</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {availablePages.map((page) => (
                  <div key={page} className="flex items-center space-x-2">
                    <Checkbox
                      id={page}
                      checked={appConfig.pages.includes(page)}
                      onCheckedChange={() => handlePageToggle(page)}
                    />
                    <Label htmlFor={page} className="text-sm font-medium">
                      {page}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            
            <Separator />
            
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium">Custom Pages</h4>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCustomPageAdd}
                  className="flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Custom Page
                </Button>
              </div>
              
              {appConfig.customPages.length > 0 ? (
                <div className="space-y-2">
                  {appConfig.customPages.map((page, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{page.name}</div>
                        <div className="text-xs text-muted-foreground">{page.description}</div>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleCustomPageRemove(index)}
                        className="ml-2"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground italic">No custom pages added yet.</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Advanced Options */}
        <Collapsible open={showAdvancedOptions} onOpenChange={setShowAdvancedOptions}>
          <CollapsibleTrigger asChild>
            <Card className="cursor-pointer hover:bg-muted/50 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Advanced Configuration
                  </div>
                  {showAdvancedOptions ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </CardTitle>
              </CardHeader>
            </Card>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <Card className="mt-2">
              <CardContent className="pt-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>State Management</Label>
                    <Select 
                      value={appConfig.architecture.stateManagement} 
                      onValueChange={(value: 'riverpod' | 'bloc' | 'provider' | 'getx') => 
                        handleNestedConfigChange('architecture', 'stateManagement', value)
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="riverpod">Riverpod (Recommended)</SelectItem>
                        <SelectItem value="bloc">BLoC Pattern</SelectItem>
                        <SelectItem value="provider">Provider</SelectItem>
                        <SelectItem value="getx">GetX</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label>Navigation</Label>
                    <Select 
                      value={appConfig.architecture.navigation} 
                      onValueChange={(value: 'go_router' | 'auto_route' | 'navigator') => 
                        handleNestedConfigChange('architecture', 'navigation', value)
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="go_router">GoRouter (Recommended)</SelectItem>
                        <SelectItem value="auto_route">AutoRoute</SelectItem>
                        <SelectItem value="navigator">Navigator 2.0</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label>Networking</Label>
                    <Select 
                      value={appConfig.architecture.networking} 
                      onValueChange={(value: 'dio' | 'http' | 'chopper') => 
                        handleNestedConfigChange('architecture', 'networking', value)
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dio">Dio (Recommended)</SelectItem>
                        <SelectItem value="http">HTTP Package</SelectItem>
                        <SelectItem value="chopper">Chopper</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label>Local Database</Label>
                    <Select 
                      value={appConfig.architecture.database} 
                      onValueChange={(value: 'hive' | 'sqflite' | 'drift' | 'isar') => 
                        handleNestedConfigChange('architecture', 'database', value)
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hive">Hive (Recommended)</SelectItem>
                        <SelectItem value="sqflite">SQLite</SelectItem>
                        <SelectItem value="drift">Drift</SelectItem>
                        <SelectItem value="isar">Isar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label>Min SDK Version</Label>
                    <Input
                      type="number"
                      value={appConfig.deployment.minSdkVersion}
                      onChange={(e) => handleNestedConfigChange('deployment', 'minSdkVersion', parseInt(e.target.value))}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label>Target SDK Version</Label>
                    <Input
                      type="number"
                      value={appConfig.deployment.targetSdkVersion}
                      onChange={(e) => handleNestedConfigChange('deployment', 'targetSdkVersion', parseInt(e.target.value))}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label>Build Type</Label>
                    <Select 
                      value={appConfig.deployment.buildType} 
                      onValueChange={(value: 'debug' | 'release') => 
                        handleNestedConfigChange('deployment', 'buildType', value)
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="debug">Debug</SelectItem>
                        <SelectItem value="release">Release</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </CollapsibleContent>
        </Collapsible>

        {/* Generate Button */}
        <Button
          onClick={handlePreviewApp}
          disabled={!appConfig.appName.trim() || !appConfig.description.trim() || !appConfig.category || isGeneratingPreview || isValidating}
          className="w-full h-12 text-lg font-semibold"
          style={{ backgroundColor: appConfig.colors.primary }}
        >
          {isValidating ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Validating Description...
            </>
          ) : isGeneratingPreview ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Generating AI Preview...
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5 mr-2" />
              Generate My Professional App
            </>
          )}
        </Button>
      </div>

      {/* Live Preview Sidebar */}
      <div className="space-y-6">
        <Card className="sticky top-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Live Preview</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPreviewDevice('mobile')}
                  className={previewDevice === 'mobile' ? 'bg-primary text-primary-foreground' : ''}
                >
                  <SmartphoneIcon className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPreviewDevice('tablet')}
                  className={previewDevice === 'tablet' ? 'bg-primary text-primary-foreground' : ''}
                >
                  <Tablet className="w-4 h-4" />
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`mx-auto bg-gray-100 rounded-lg p-4 ${
              previewDevice === 'mobile' ? 'w-64 h-96' : 'w-80 h-96'
            }`}>
              <div className="w-full h-full bg-white rounded-lg shadow-inner flex flex-col">
                {/* Mock App Bar */}
                <div 
                  className="h-12 flex items-center justify-center text-white font-medium rounded-t-lg"
                  style={{ backgroundColor: appConfig.colors.primary }}
                >
                  {appConfig.appName || 'Your App'}
                </div>
                
                {/* Mock Content */}
                <div className="flex-1 p-4 space-y-3">
                  <div className="text-sm text-gray-600">
                    Category: {appConfig.category || 'Not selected'}
                  </div>
                  <div className="text-xs text-gray-500">
                    {appConfig.description || 'Add a description to see preview'}
                  </div>
                  
                  {/* Mock Feature Pills */}
                  <div className="flex flex-wrap gap-1">
                    {Object.entries(appConfig.features)
                      .filter(([_, enabled]) => enabled)
                      .slice(0, 4)
                      .map(([feature, _]) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                  </div>
                  
                  {/* Mock Pages */}
                  <div className="space-y-1">
                    <div className="text-xs font-medium text-gray-700">Pages:</div>
                    {appConfig.pages.slice(0, 3).map(page => (
                      <div key={page} className="text-xs text-gray-500">• {page}</div>
                    ))}
                    {appConfig.pages.length > 3 && (
                      <div className="text-xs text-gray-400">+{appConfig.pages.length - 3} more</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 text-center">
              <p className="text-xs text-muted-foreground">
                This is a preview of your app configuration. The actual generated app will be much more detailed and functional.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Configuration Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="w-5 h-5" />
              Configuration Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Features Selected:</span>
              <Badge variant="secondary">
                {Object.values(appConfig.features).filter(Boolean).length}
              </Badge>
            </div>
            <div className="flex justify-between text-sm">
              <span>Pages:</span>
              <Badge variant="secondary">
                {appConfig.pages.length + appConfig.customPages.length}
              </Badge>
            </div>
            <div className="flex justify-between text-sm">
              <span>State Management:</span>
              <Badge variant="outline">
                {appConfig.architecture.stateManagement}
              </Badge>
            </div>
            <div className="flex justify-between text-sm">
              <span>Estimated Complexity:</span>
              <Badge variant={
                Object.values(appConfig.features).filter(Boolean).length > 5 ? "destructive" :
                Object.values(appConfig.features).filter(Boolean).length > 2 ? "default" : "secondary"
              }>
                {Object.values(appConfig.features).filter(Boolean).length > 5 ? "High" :
                 Object.values(appConfig.features).filter(Boolean).length > 2 ? "Medium" : "Low"}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderPreviewStep = () => (
    <div className="fixed inset-0 z-50 bg-background">
      <InteractivePreview 
        config={appConfig}
        aiPreviewData={aiPreviewData}
        onApprove={handleApprovePreview}
        onBack={() => setCurrentStep('configure')}
      />
    </div>
  );

  const renderGenerateStep = () => (
    <div className="max-w-2xl mx-auto text-center space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Generating Your Professional App</h2>
        <p className="text-muted-foreground">
          Our AI is creating your complete Flutter project with all the features and architecture you specified.
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <Loader2 className="w-16 h-16 animate-spin text-primary" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Code className="w-6 h-6 text-primary" />
            </div>
          </div>
          
          <div className="w-full max-w-md">
            <Progress value={generationProgress} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>0%</span>
              <span>{Math.round(generationProgress)}%</span>
              <span>100%</span>
            </div>
          </div>
          
          <div className="text-center">
            <p className="font-medium">{currentGenerationStep}</p>
            <p className="text-sm text-muted-foreground">
              This may take 2-5 minutes depending on complexity
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="text-center p-4 border rounded-lg">
            <Layout className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="text-sm font-medium">UI Components</div>
          </div>
          <div className="text-center p-4 border rounded-lg">
            <Database className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="text-sm font-medium">Data Layer</div>
          </div>
          <div className="text-center p-4 border rounded-lg">
            <Shield className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="text-sm font-medium">Security</div>
          </div>
          <div className="text-center p-4 border rounded-lg">
            <Cpu className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="text-sm font-medium">Performance</div>
          </div>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="whitespace-pre-line">{error}</AlertDescription>
        </Alert>
      )}

      {successMessage && (
        <Alert className="border-green-500 bg-green-50 dark:bg-green-950">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-700 dark:text-green-400">{successMessage}</AlertDescription>
        </Alert>
      )}
    </div>
  );

  const renderEditStep = () => (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">App Generated Successfully! 🎉</h2>
          <p className="text-muted-foreground">
            Your Flutter project is ready. You can preview, edit, and download it.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={handleBuildProject} disabled={isGenerating}>
            {isGenerating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Play className="w-4 h-4 mr-2" />}
            Build & Preview
          </Button>
          <Button onClick={handleDownload} variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download ZIP
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* File Explorer */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FolderOpen className="w-5 h-5" />
              Project Files
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96">
              <div className="space-y-1">
                {generatedResult?.files.map((file, index) => (
                  <div
                    key={index}
                    className={`p-2 rounded cursor-pointer hover:bg-muted transition-colors ${
                      selectedFile === file.path ? 'bg-primary/10 border border-primary/20' : ''
                    }`}
                    onClick={() => handleFileSelect(file.path)}
                  >
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      <span className="text-sm font-mono">{file.path}</span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Code Editor */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code className="w-5 h-5" />
                {selectedFile || 'Select a file to edit'}
              </div>
              {selectedFile && (
                <Button onClick={handleSaveFile} size="sm">
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedFile ? (
              <div className="space-y-4">
                <Textarea
                  value={fileContent}
                  onChange={(e) => handleFileContentChange(e.target.value)}
                  className="min-h-96 font-mono text-sm"
                  placeholder="File content will appear here..."
                />
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Info className="w-3 h-3" />
                  You can edit the code directly. Changes will be included in the download.
                </div>
              </div>
            ) : (
              <div className="h-96 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Select a file from the project explorer to view and edit its contents.</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Project Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {generatedResult?.files.length || 0}
              </div>
              <div className="text-sm text-muted-foreground">Files Generated</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {appConfig.pages.length + appConfig.customPages.length}
              </div>
              <div className="text-sm text-muted-foreground">Screens Created</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {Object.values(appConfig.features).filter(Boolean).length}
              </div>
              <div className="text-sm text-muted-foreground">Features Integrated</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {generatedResult?.files.reduce((acc, file) => acc + file.content.length, 0) || 0}
              </div>
              <div className="text-sm text-muted-foreground">Lines of Code</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-center">
        <Button onClick={handleStartOver} variant="outline">
          <RefreshCw className="w-4 h-4 mr-2" />
          Create Another App
        </Button>
      </div>
    </div>
  );

  const renderCompleteStep = () => (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="text-center">
        <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
        <h2 className="text-4xl font-bold mb-2">Your App is Live! 🚀</h2>
        <p className="text-muted-foreground text-lg">
          Your Flutter project has been built successfully and is ready for testing and deployment.
        </p>
      </div>

      {buildResult && (
        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="text-green-800">Live Preview Available</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-700">
                  Your app is now running and accessible via the link below:
                </p>
                <a 
                  href={buildResult.previewUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline font-medium"
                >
                  {buildResult.previewUrl}
                </a>
              </div>
              <Button asChild>
                <a 
                  href={buildResult.previewUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  Open App
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</div>
              <div>
                <div className="font-medium">Test Your App</div>
                <div className="text-sm text-muted-foreground">Use the live preview to test all features</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</div>
              <div>
                <div className="font-medium">Download Source Code</div>
                <div className="text-sm text-muted-foreground">Get the complete Flutter project</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</div>
              <div>
                <div className="font-medium">Deploy to Stores</div>
                <div className="text-sm text-muted-foreground">Publish to Google Play & App Store</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Project Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span>App Name:</span>
              <span className="font-medium">{appConfig.appName}</span>
            </div>
            <div className="flex justify-between">
              <span>Category:</span>
              <span className="font-medium">{appConfig.category}</span>
            </div>
            <div className="flex justify-between">
              <span>Files Generated:</span>
              <span className="font-medium">{generatedResult?.files.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Features:</span>
              <span className="font-medium">{Object.values(appConfig.features).filter(Boolean).length}</span>
            </div>
            <div className="flex justify-between">
              <span>Screens:</span>
              <span className="font-medium">{appConfig.pages.length + appConfig.customPages.length}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button onClick={handleDownload} className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Download Complete Project
            </Button>
            <Button onClick={() => setCurrentStep('edit')} variant="outline" className="w-full">
              <Edit3 className="w-4 h-4 mr-2" />
              Edit Code Again
            </Button>
            <Button onClick={handleStartOver} variant="outline" className="w-full">
              <RefreshCw className="w-4 h-4 mr-2" />
              Create New App
            </Button>
          </CardContent>
        </Card>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="whitespace-pre-line">{error}</AlertDescription>
        </Alert>
      )}

      {successMessage && (
        <Alert className="border-green-500 bg-green-50 dark:bg-green-950">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-700 dark:text-green-400">{successMessage}</AlertDescription>
        </Alert>
      )}
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Enhanced Sidebar */}
      <div className="w-72 bg-white/80 backdrop-blur-sm shadow-xl border-r border-border/40">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Genius App Builder</h1>
              <p className="text-xs text-muted-foreground">Professional Edition</p>
            </div>
          </div>
          
          <nav className="space-y-2">
            {sidebarItems.map((item, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all duration-200 ${
                  item.active 
                    ? 'bg-gradient-to-r from-primary/10 to-purple-600/10 text-primary border border-primary/20 shadow-sm' 
                    : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </div>
            ))}
          </nav>

          {/* Progress Indicator */}
          <div className="mt-8 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Progress</span>
              <Badge variant="secondary">
                Step {currentStep === 'configure' ? 1 : currentStep === 'preview' ? 2 : currentStep === 'generate' ? 3 : currentStep === 'edit' ? 4 : 5} of 5
              </Badge>
            </div>
            <Progress 
              value={
                currentStep === 'configure' ? 20 : 
                currentStep === 'preview' ? 40 : 
                currentStep === 'generate' ? 60 : 
                currentStep === 'edit' ? 80 : 100
              } 
              className="h-2" 
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Configure</span>
              <span>Complete</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Enhanced Header */}
        <header className="bg-white/60 backdrop-blur-sm border-b border-border/40 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                Professional Flutter App Builder
              </h1>
              <p className="text-muted-foreground mt-1">
                Create production-ready Flutter apps with AI assistance and professional architecture
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                {currentStep === 'configure' ? 'Configuring' : 
                 currentStep === 'preview' ? 'Previewing' : 
                 currentStep === 'generate' ? 'Generating' : 
                 currentStep === 'edit' ? 'Editing' : 'Complete'}
              </Badge>
              <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-green-500/20">
                ✨ Professional Edition
              </Badge>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-8 overflow-auto">
          {currentStep === 'configure' && renderConfigurationStep()}
          {currentStep === 'preview' && renderPreviewStep()}
          {currentStep === 'generate' && renderGenerateStep()}
          {currentStep === 'edit' && renderEditStep()}
          {currentStep === 'complete' && renderCompleteStep()}
        </div>
      </div>
    </div>
  );
}
