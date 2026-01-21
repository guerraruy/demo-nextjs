import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, value } = body;

    if (type === 'path' && value) {
      revalidatePath(value);
      return NextResponse.json({
        success: true,
        message: `Revalidated path: ${value}`,
        timestamp: new Date().toISOString(),
      });
    }

    if (type === 'tag' && value) {
      revalidateTag(value);
      return NextResponse.json({
        success: true,
        message: `Revalidated tag: ${value}`,
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json(
      { success: false, message: 'Invalid type or value' },
      { status: 400 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid request body' },
      { status: 400 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Revalidation API',
    usage: {
      method: 'POST',
      body: {
        type: 'path | tag',
        value: 'The path or tag to revalidate',
      },
    },
  });
}
