'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePreviewInputSchema = z.object({
  appName: z.string(),
  description: z.string(),
  category: z.string(),
  targetAudience: z.string(),
  theme: z.enum(['light', 'dark', 'custom']),
  colors: z.object({
    primary: z.string(),
    secondary: z.string(),
    accent: z.string(),
  }),
  pages: z.array(z.string()),
  customPages: z.array(z.object({
    name: z.string(),
    description: z.string(),
    type: z.string(),
  })),
  features: z.record(z.boolean()),
});

export type GeneratePreviewInput = z.infer<typeof GeneratePreviewInputSchema>;

const PageWidgetSchema = z.object({
  type: z.enum(['header', 'text', 'image', 'button', 'list', 'card', 'grid', 'form', 'chart', 'icon', 'divider']),
  content: z.string().optional(),
  style: z.record(z.string()).optional(),
  action: z.string().optional(),
  children: z.array(z.any()).optional(),
});

const GeneratePreviewOutputSchema = z.object({
  pages: z.array(z.object({
    name: z.string(),
    title: z.string(),
    widgets: z.array(PageWidgetSchema),
    backgroundColor: z.string().optional(),
    hasAppBar: z.boolean().default(true),
  })),
});

export type GeneratePreviewOutput = z.infer<typeof GeneratePreviewOutputSchema>;

const generatePreviewPrompt = ai.definePrompt({
  name: 'generatePreviewPrompt',
  input: {schema: GeneratePreviewInputSchema},
  output: {schema: GeneratePreviewOutputSchema},
  prompt: `You are an expert Flutter UI/UX designer. Generate interactive preview content for a mobile app based on the user's configuration.

**App Configuration:**
- App Name: {{{appName}}}
- Description: {{{description}}}
- Category: {{{category}}}
- Target Audience: {{{targetAudience}}}
- Theme: {{{theme}}}
- Primary Color: {{{colors.primary}}}
- Secondary Color: {{{colors.secondary}}}
- Accent Color: {{{colors.accent}}}
- Pages: {{{pages}}}
- Custom Pages: {{{customPages}}}
- Features: {{{features}}}

**Your Task:**
Generate a structured preview for EACH page that includes realistic widgets and content. The preview should be interactive and visually represent what the final app will look like.

**For Each Page, Generate:**
1. **Page Title**: A clear, descriptive title
2. **Widgets Array**: A list of UI components with the following structure:
   - type: "header", "text", "image", "button", "list", "card", "grid", "form", "chart", "icon", or "divider"
   - content: The actual text or data to display (realistic, not placeholders)
   - style: Optional styling hints (fontSize, color, alignment, etc.)
   - action: Optional action description (e.g., "Navigate to Profile", "Submit Form")
   - children: Optional nested widgets for complex layouts

**Widget Types Guide:**
- **header**: Page headers and section titles
- **text**: Paragraphs, descriptions, labels
- **image**: Images with descriptive content
- **button**: Action buttons with clear labels
- **list**: Lists of items (e.g., products, users, notifications)
- **card**: Information cards with multiple elements
- **grid**: Grid layouts for galleries or dashboards
- **form**: Input fields for user data
- **chart**: Data visualizations and graphs
- **icon**: Icons with optional labels
- **divider**: Visual separators

**Important Guidelines:**
1. Generate REALISTIC, MEANINGFUL content based on the app description and target audience
2. For standard pages (Home, Dashboard, Profile, etc.), create appropriate widgets that match their purpose
3. For custom pages, use the page description to generate relevant content
4. Make the content cohesive with the app's theme and purpose
5. Include interactive elements (buttons, forms) with clear actions
6. Use the app's color scheme in styling hints
7. Create 5-15 widgets per page for a rich, realistic preview
8. NO placeholder text like "Lorem ipsum" or "Coming soon" - create real content

**Examples:**

For a "Shopping App" Home page:
- Header with app name and search icon
- Grid of product cards with images, names, prices
- "Featured Products" section with horizontal scrollable cards
- Bottom navigation buttons

For a "Fitness App" Dashboard:
- Welcome header with user name
- Chart showing weekly activity
- Cards for "Today's Workout", "Calories Burned", "Steps Taken"
- List of recent activities
- Action button to "Start New Workout"

Generate the preview structure now:`,
});

export async function generatePreviewFromConfig(input: GeneratePreviewInput): Promise<GeneratePreviewOutput> {
  return generatePreviewFromConfigFlow(input);
}

const generatePreviewFromConfigFlow = ai.defineFlow(
  {
    name: 'generatePreviewFromConfigFlow',
    inputSchema: GeneratePreviewInputSchema,
    outputSchema: GeneratePreviewOutputSchema,
  },
  async input => {
    try {
      const {output} = await generatePreviewPrompt(input);
      
      if (!output || !output.pages || output.pages.length === 0) {
        return createFallbackPreview(input);
      }
      
      return output;
    } catch (error) {
      console.error('Preview generation error:', error);
      return createFallbackPreview(input);
    }
  }
);

function createFallbackPreview(input: GeneratePreviewInput): GeneratePreviewOutput {
  const allPages = [...input.pages, ...input.customPages.map(p => p.name)];
  
  return {
    pages: allPages.map(pageName => ({
      name: pageName,
      title: pageName,
      hasAppBar: true,
      widgets: [
        {
          type: 'header',
          content: `Welcome to ${input.appName}`,
        },
        {
          type: 'text',
          content: input.description || `This is the ${pageName} page`,
        },
        {
          type: 'button',
          content: 'Get Started',
          action: 'Navigate to next page',
        },
      ],
    })),
  };
}
