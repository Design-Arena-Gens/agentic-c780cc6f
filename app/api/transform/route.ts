import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const getOpenAIClient = () => {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || '',
  });
};

export async function POST(request: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    const openai = getOpenAIClient();

    const formData = await request.formData();
    const image = formData.get('image') as File;

    if (!image) {
      return NextResponse.json(
        { error: 'No image provided' },
        { status: 400 }
      );
    }

    // Convert image to base64
    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64Image = buffer.toString('base64');
    const mimeType = image.type;
    const dataUrl = `data:${mimeType};base64,${base64Image}`;

    // Use OpenAI's DALL-E 3 image editing with GPT-4 Vision to analyze and generate
    // First, analyze the image to understand the boat type and context
    const analysisResponse = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `Analyze this boat image and describe: 1) The type and size of boat/yacht, 2) Its key features and colors, 3) Any visible branding or distinctive characteristics. Be detailed and specific for image generation purposes.`
            },
            {
              type: 'image_url',
              image_url: {
                url: dataUrl,
              },
            },
          ],
        },
      ],
      max_tokens: 500,
    });

    const boatDescription = analysisResponse.choices[0].message.content || 'a boat';

    // Generate the enhanced image using DALL-E 3
    const enhancedPrompt = `Create a professional, high-quality photograph of ${boatDescription}.

The image must show the boat in beautiful water - either cruising through scenic waterways, moored at an upscale marina, or floating in crystal-clear coastal waters.

CRITICAL REQUIREMENTS:
- Remove ALL trailer elements, wheels, straps, or parking lot/garage backgrounds completely
- Use a telephoto/zoom lens perspective (70-200mm equivalent) to make the boat fill the frame impressively without distortion
- The boat should appear substantial and command the frame, taking up 60-70% of the image
- For interior shots: use wide-angle lens (16-24mm) to make spaces look spacious and luxurious
- Ensure perfect lighting: golden hour or bright overcast conditions
- Water must look pristine and inviting - clear blues, gentle reflections
- Background: upscale marina, scenic coastline, or beautiful waterways appropriate for this boat class
- Professional composition with rule of thirds
- Sharp focus on the boat, slight depth of field for background
- No leftover artifacts, objects, or elements from the original trailer/parking setting
- Make it look like a professional dealership or yacht magazine photograph
- Color grading: vibrant but natural, enhancing blues and whites

Style: High-end marine photography, professional dealership quality, magazine-worthy shot.`;

    const imageResponse = await openai.images.generate({
      model: 'dall-e-3',
      prompt: enhancedPrompt,
      n: 1,
      size: '1792x1024',
      quality: 'hd',
      style: 'natural',
    });

    const generatedImageUrl = imageResponse.data?.[0]?.url;

    if (!generatedImageUrl) {
      throw new Error('Failed to generate image');
    }

    return NextResponse.json({
      imageUrl: generatedImageUrl,
      description: boatDescription,
    });

  } catch (error: any) {
    console.error('Error transforming image:', error);
    return NextResponse.json(
      {
        error: 'Failed to transform image',
        details: error.message
      },
      { status: 500 }
    );
  }
}
