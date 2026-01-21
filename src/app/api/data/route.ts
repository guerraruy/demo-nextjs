import { NextResponse } from 'next/server';
import { generateRandomNumber, generateTimestamp } from '@/lib/mock-data';

export async function GET() {
  // Simulate some processing time
  await new Promise((resolve) => setTimeout(resolve, 100));

  const data = {
    message: 'Hello from the API!',
    timestamp: generateTimestamp(),
    randomNumber: generateRandomNumber(),
    cached: true,
  };

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 200));

    return NextResponse.json({
      success: true,
      message: 'Data received successfully',
      received: body,
      timestamp: generateTimestamp(),
    });
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid JSON body' },
      { status: 400 }
    );
  }
}
