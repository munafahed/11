import { NextRequest, NextResponse } from 'next/server';
import { validateDescription, type ValidateDescriptionInput } from '@/ai/flows';

export async function POST(request: NextRequest) {
  try {
    const body: ValidateDescriptionInput = await request.json();
    
    if (!body.description) {
      return NextResponse.json(
        { error: 'Description is required' },
        { status: 400 }
      );
    }

    if (!body.type || !['app', 'page'].includes(body.type)) {
      return NextResponse.json(
        { error: 'Type must be either "app" or "page"' },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      const fallbackValidation = {
        accepted: body.description.trim().length >= 20,
        reason: body.description.trim().length >= 20 
          ? 'Description looks good! Ready to generate.' 
          : `Please describe your ${body.type} in more detail.`,
        suggestions: body.description.trim().length < 20 
          ? [
              `Add more details about the ${body.type}'s purpose`,
              'Describe the main features or sections',
              'Explain who will use it and why'
            ] 
          : undefined
      };

      return NextResponse.json({
        success: true,
        validation: fallbackValidation,
      });
    }

    const result = await validateDescription(body);
    
    return NextResponse.json({
      success: true,
      validation: result,
    });

  } catch (error) {
    console.error('Validation API error:', error);
    return NextResponse.json(
      { 
        error: error instanceof Error ? error.message : 'Unknown validation error',
        success: false 
      },
      { status: 500 }
    );
  }
}
