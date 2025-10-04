# Overview

This is a Next.js-based AI-powered app generation platform called "AppForge AI" (branded as "Genius APPio"). The platform allows users to generate complete Flutter applications by providing natural language prompts describing their desired app features, pages, and design. The system leverages Google's Gemini AI through Genkit to interpret user prompts and generate structured Flutter project files that can be downloaded as ZIP archives.

# Recent Updates

## October 4, 2025 - Complete AI App Generation Logic Implementation
- **Asynchronous AI Processing**: All AI generation runs asynchronously with proper async/await patterns
  - `generateAIPreview()` function handles preview generation asynchronously
  - `generateApp()` function handles full Flutter project generation asynchronously
  - Non-blocking UI ensures smooth user experience during generation
- **Advanced Loading Indicators**: Multi-level loading states and progress tracking
  - Real-time progress bar showing generation completion percentage (0-100%)
  - Step-by-step status messages (Initializing, Analyzing, Generating Pages, Creating Files, etc.)
  - Animated Loader2 spinner component during AI processing
  - `isGenerating` and `isGeneratingPreview` states control UI feedback
  - `simulateGenerationProgress()` provides visual feedback throughout the process
- **Organized File Structure**: Generated pages saved in lib/pages/ directory
  - AI prompt explicitly instructs to create all pages in lib/pages/ folder
  - Each page is a separate .dart file with proper naming convention
  - Complete Flutter project structure with pubspec.yaml, main.dart, app.dart, etc.
  - Additional directories: lib/widgets/, lib/models/, lib/services/, lib/core/
- **Automatic Navigation Updates**: Generated routes automatically integrated
  - AI generates routing configuration based on selected navigation library (GoRouter/AutoRoute/Navigator)
  - All pages automatically added to app routing with proper route names
  - Navigation setup included in main.dart with complete route definitions
  - Deep linking and route transitions configured automatically
- **Live Phone Preview**: Interactive app display in device emulator
  - `InteractivePreview` component shows generated app in realistic device frame
  - `FlutterScreenSimulator` renders AI-generated pages with actual widgets
  - Device selector supports mobile, tablet, and desktop views
  - Theme toggle switches between light and dark modes
  - Full navigation between all generated pages
  - Click interactions and button actions work in preview
  - Real-time updates as configuration changes

## October 4, 2025 - AI-Driven Interactive Preview System
- **AI-Powered Preview Generation**: Implemented automated AI-driven preview generation that creates dynamic, personalized app previews
  - Created new Genkit flow (`generate-preview-from-config.ts`) that uses Google Gemini AI to analyze app configuration and generate structured page previews with widgets and dynamic content
  - Built `/api/generate-preview` API route to handle AI preview generation requests
  - AI generates realistic, context-aware content based on app name, description, category, target audience, pages, and features
  - Supports 11 widget types: header, text, button, card, list, grid, image, icon, divider, form, and chart
  - Fallback system ensures preview generation even if AI fails
- **Interactive Preview Implementation**: Replaced static preview with fully interactive Flutter screen simulator
  - Created `DeviceFrame` component with device selector (mobile/tablet/desktop views)
  - Implemented `FlutterScreenSimulator` with dynamic AI-generated screen rendering via `AIGeneratedScreen` component
  - Falls back to 14+ pre-built screen simulations (Splash, Login, Register, Home, Dashboard, Profile, Search, Notifications, Settings, Chat, About, Help & Support, Terms & Privacy, Feedback, and custom pages) if AI preview not available
  - Built `InteractivePreview` container with left sidebar navigation, center device preview, and right info panel
  - Integrated seamlessly into existing dashboard workflow between configuration and generation steps
- **User Experience Enhancement**: Users can now:
  - Fill in app configuration form with all app details
  - Click "Generate My Professional App" button to trigger AI preview generation
  - Wait for AI to analyze configuration and generate personalized preview content
  - Navigate between all configured app screens with AI-generated widgets and content
  - Toggle between light and dark themes in real-time
  - Test button interactions and UI flows
  - View app on different device sizes (mobile/tablet/desktop)
  - Review AI-generated content and app configuration before final generation
- **Technical Implementation**: Full AI-to-UI pipeline with type-safe data flow
  - Dashboard collects form data and triggers `/api/generate-preview` call
  - Genkit processes configuration using Gemini AI model
  - Structured JSON response with page widgets and content
  - Type-safe data passing from API → Dashboard → InteractivePreview → FlutterScreenSimulator
  - Case-insensitive page name matching for robust AI integration
  - React-based dynamic widget rendering system
  - Smooth transitions and animations for professional feel
  - Responsive design adapts to all screen sizes

## September 26, 2025 - App Generation Bug Fix
- **Fixed Flutter Template Issues**: Resolved ReferenceError in flutter-template.ts caused by improper template literal escaping
  - Fixed Gradle build configuration template literals to prevent TypeScript interpolation
  - Corrected AndroidManifest.xml to properly handle app name substitution
  - Ensured proper Flutter Application class reference for Android builds
- **Environment Configuration**: Set up GEMINI_API_KEY environment variable for AI functionality
- **App Generation**: Flutter app generation functionality is now fully operational
- **Build System Fix**: Added support for additional Flutter configuration files (l10n.yaml, pubspec.lock, etc.) to resolve build errors
- **Preview System Fix**: Created proper Next.js route for serving Flutter app previews, resolving 404 errors when viewing generated apps

## September 17, 2025 - GitHub Import & AI Enhancement
- **GitHub Import Setup**: Successfully imported and configured the project to run in Replit environment
- **AI Generation Enhancement**: Improved AI prompt engineering for better organized Flutter code generation
  - Enhanced prompt to extract app specifications (name, backend, description, pages, features, colors)
  - Added structured data passing for better AI understanding
  - Configured to generate clean, organized Dart code instead of paragraphs
- **Complete Flutter Project Generation**: Implemented full Flutter project skeleton generation
  - Created comprehensive Flutter web project template with all necessary files
  - AI-generated files now overlay on complete project structure instead of partial lib/ folder
  - Generated projects are now complete and runnable with `flutter run -d chrome`
  - Includes all necessary web platform files: index.html, manifest.json, PWA icons, etc.
  - Android and iOS support planned for future implementation when Flutter SDK is available
- **Environment Configuration**: Set up Google AI API integration and Firebase configuration
- **Deployment Ready**: Configured deployment settings for production use
- **Performance**: All components tested and working correctly on port 5000

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: Next.js 15.3.3 with TypeScript and React Server Components
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **UI Components**: Radix UI primitives for accessibility and customization
- **Animations**: Framer Motion for smooth transitions and interactive elements
- **Theme Support**: Dark/light mode toggle with next-themes
- **Responsive Design**: Mobile-first approach with responsive breakpoints

## Backend Architecture
- **AI Integration**: Google Genkit framework with Gemini 2.5 Flash model for prompt processing
- **Authentication**: Firebase Authentication for user management
- **Routing**: Next.js App Router for file-based routing and API routes
- **State Management**: React hooks and context for local state management

## Core Features
- **AI App Generation**: Natural language to Flutter code conversion
- **Interactive Preview System**: Live, interactive simulation of all app screens before generation
  - Device-agnostic preview (mobile/tablet/desktop)
  - Theme switching (light/dark mode)
  - Screen navigation and interaction testing
  - Real-time configuration visualization
- **Icon Generation**: AI-powered app icon creation based on app description
- **Multi-Backend Support**: Options for Firebase, Supabase, or custom Node.js backends
- **Real-time Progress**: Sidebar showing generation status and file structure
- **Bilingual Support**: Arabic and English with RTL/LTR layout support

## Design System
- **Color Scheme**: Olive green primary (#708238), light olive background (#E0E5D0), soft brown accent (#827038)
- **Typography**: PT Sans font family for both headlines and body text
- **Icons**: Lucide React icon library for consistency
- **Particles**: Interactive particle background using tsParticles

## File Generation Flow
1. **User Configuration** - User configures app through comprehensive dashboard interface:
   - Basic information (name, category, description, target audience)
   - Design preferences (theme, colors, app icon)
   - Page selection (standard + custom pages)
   - Features and integrations (Firebase, analytics, payment, etc.)
   - Architecture choices (state management, navigation, networking)

2. **AI Preview Generation** (Asynchronous) - Click "Generate My Professional App" button:
   - ✓ Loading indicator appears with animated spinner
   - ✓ Async call to `/api/generate-preview` endpoint
   - ✓ Genkit AI analyzes configuration and generates page widgets
   - ✓ Structured JSON response with realistic content for each page
   - ✓ Preview data loaded into InteractivePreview component

3. **Interactive Preview** - User navigates through simulated app screens:
   - ✓ Live phone emulator displays generated app in device frame
   - ✓ Test all configured pages with AI-generated widgets
   - ✓ Toggle between light/dark themes in real-time
   - ✓ View on different device sizes (mobile/tablet/desktop)
   - ✓ Review and approve before final generation

4. **Full App Generation** (Asynchronous) - Click "Approve & Generate Project" button:
   - ✓ Progress bar and status messages show real-time progress
   - ✓ System creates complete Flutter web project template
   - ✓ Async call to `/api/generate-app` endpoint
   - ✓ Genkit processes enhanced prompt using Gemini AI model
   - ✓ AI generates all files:
     * Main application files (main.dart, app.dart)
     * All pages in lib/pages/ directory as separate .dart files
     * Navigation routes automatically configured
     * Models, services, and widgets
     * Custom pubspec.yaml with dependencies
   - ✓ AI-generated files merged with complete project template
   - ✓ Navigation routes automatically integrated into routing configuration

5. **Display & Download**:
   - ✓ Generated app displayed in phone preview with full navigation
   - ✓ Complete, runnable Flutter project packaged as ZIP
   - ✓ Download button provides instant access to project files

### Template Files Generated
- **Web Platform**: index.html, manifest.json, PWA icons, web configuration
- **Project Root**: pubspec.yaml, .gitignore, .metadata, analysis_options.yaml
- **Application Code**: lib/main.dart with Material 3 architecture
- **Testing**: Basic widget tests and test configuration

Note: Projects are currently web-optimized. Android and iOS platform support will be added in future versions when Flutter SDK is available in the environment.

# External Dependencies

## AI Services
- **Google Genkit**: AI orchestration framework for prompt processing
- **Gemini 2.5 Flash**: Google's language model for code generation
- **Firebase Genkit Integration**: Serverless AI function execution

## Authentication & Database
- **Firebase**: User authentication and project configuration storage
- **Firebase Auth**: Email/password authentication with profile management

## UI & Styling
- **shadcn/ui**: Pre-built accessible component library
- **Radix UI**: Primitive components for complex UI patterns
- **Tailwind CSS**: Utility-first styling framework
- **next-themes**: Theme switching functionality

## Development Tools
- **TypeScript**: Type safety and better developer experience
- **ESLint**: Code linting and formatting
- **React Hook Form**: Form handling with validation
- **Zod**: Schema validation for forms and API responses

## Additional Services
- **Particle Effects**: tsParticles for animated background
- **Form Validation**: hookform/resolvers with Zod schemas
- **Animation Library**: Framer Motion for smooth transitions
- **File Processing**: JSZip for creating downloadable project archives