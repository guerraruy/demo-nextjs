import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';
import { ServerTimestamp } from '@/components/ui/timestamp';
import { generateRandomNumber, generateTimestamp } from '@/lib/mock-data';

// Force dynamic rendering to demonstrate caching concepts
export const dynamic = 'force-dynamic';

function getCachedData() {
  // Simulating cached data - in a real app, this would be a fetch() call
  // that gets cached by Next.js
  return {
    message: 'Hello from the cached data!',
    timestamp: generateTimestamp(),
    randomNumber: generateRandomNumber(),
    cached: true,
  };
}

export default async function DataCachePage() {
  const data = getCachedData();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Data Cache
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Next.js extends the native fetch API to automatically cache requests.
          This means data is fetched once and reused across requests.
        </p>
      </div>

      <ExplanationCard
        title="How Data Caching Works"
        description="When you use fetch() in a Server Component, Next.js automatically caches the response."
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>First request fetches from the data source</li>
          <li>Response is stored in the Data Cache</li>
          <li>Subsequent requests return cached data</li>
          <li>Cache persists across requests and deployments</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Demonstration
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          This demo shows data that would normally be cached. In a real app with
          external API calls, the timestamp below would stay the same on refreshes.
        </p>

        <div className="space-y-4">
          <ServerTimestamp variant="render" />

          <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Simulated Cached Data:</p>
            <pre className="text-sm overflow-x-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md p-4">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              <strong>Note:</strong> In production with real external APIs, the data would
              be cached and the timestamp would stay the same until revalidation.
              This demo uses dynamic rendering to show fresh data on each request.
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Implementation
        </h3>
        <CodeBlock
          filename="page.tsx"
          code={`async function getCachedData() {
  // fetch() is cached by default in Next.js
  const response = await fetch('https://api.example.com/data');
  return response.json();
}

export default async function Page() {
  // This data will be cached
  const data = await getCachedData();

  return <div>{JSON.stringify(data)}</div>;
}`}
        />
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Cache Tags
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          You can tag cached data for targeted revalidation:
        </p>
        <CodeBlock
          filename="page.tsx"
          code={`// Tag the cached data
const response = await fetch('https://api.example.com/data', {
  next: { tags: ['my-data'] }
});

// Later, revalidate by tag
import { revalidateTag } from 'next/cache';
revalidateTag('my-data');`}
        />
      </div>

      <ExplanationCard
        title="When Data Cache is Useful"
        description="Data caching is beneficial for:"
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>External API calls that don&apos;t change frequently</li>
          <li>Database queries for relatively static data</li>
          <li>Reducing load on external services</li>
          <li>Improving response times for repeated requests</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
