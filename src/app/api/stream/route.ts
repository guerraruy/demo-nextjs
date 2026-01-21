export const runtime = 'edge';

export async function GET() {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const messages = [
        'Starting stream...',
        'Processing data...',
        'Analyzing results...',
        'Generating output...',
        'Almost done...',
        'Stream complete!',
      ];

      for (const message of messages) {
        const data = JSON.stringify({
          message,
          timestamp: new Date().toISOString(),
        });

        controller.enqueue(encoder.encode(`data: ${data}\n\n`));

        // Wait between messages
        await new Promise((resolve) => setTimeout(resolve, 500));
      }

      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
