import { NextRequest, NextResponse } from 'next/server';
import { generatePreviewFromConfig } from '@/ai/flows';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    if (!body.appName || !body.description) {
      return NextResponse.json(
        { error: 'App name and description are required' },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { 
          error: 'Gemini API key is not configured.',
          success: false 
        },
        { status: 500 }
      );
    }

    const result = await generatePreviewFromConfig(body);
    
    if (!result || !result.pages || result.pages.length === 0) {
      return NextResponse.json(
        { error: 'Failed to generate preview', success: false },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      preview: result,
      generatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Preview generation API error:', error);
    return NextResponse.json(
      { 
        error: error instanceof Error ? error.message : 'Unknown server error',
        success: false 
      },
      { status: 500 }
    );
  }
}
