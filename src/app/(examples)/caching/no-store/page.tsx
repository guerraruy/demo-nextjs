import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';
import { ServerTimestamp } from '@/components/ui/timestamp';
import { generateRandomNumber, generateTimestamp } from '@/lib/mock-data';

// Force dynamic rendering to demonstrate no-store
export const dynamic = 'force-dynamic';

async function getFreshData() {
  // Simulate fetching with no-store
  // In real apps, this would be: fetch(url, { cache: 'no-store' })
  await new Promise(resolve => setTimeout(resolve, 100));

  return {
    timestamp: generateTimestamp(),
    randomNumber: generateRandomNumber(),
    message: 'This data is always fresh!',
  };
}

export default async function NoStorePage() {
  const data = await getFreshData();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Opting Out of Cache
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Sometimes you need data to be fresh on every request. Next.js provides
          ways to opt out of caching entirely.
        </p>
      </div>

      <ExplanationCard
        title="When to Skip Caching"
        description="Some scenarios require fresh data every time:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Real-time data (stock prices, live scores)</li>
          <li>User-specific data that changes frequently</li>
          <li>Data that must reflect the latest state</li>
          <li>Testing and development scenarios</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Demonstration
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Refresh this page multiple times. Both timestamps and the random number
          will change on every request because caching is disabled.
        </p>

        <div className="space-y-4">
          <ServerTimestamp variant="render" />

          <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Fresh API Response:</p>
            <pre className="text-sm overflow-x-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-md p-4">
            <p className="text-sm text-yellow-700 dark:text-yellow-300">
              <strong>Notice:</strong> Every refresh shows different values because
              no caching is applied. This has performance implications - use wisely!
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Method 1: fetch() with no-store
          </h3>
          <CodeBlock
            filename="page.tsx"
            code={`async function getFreshData() {
  const response = await fetch('https://api.example.com/data', {
    cache: 'no-store'  // Opt out of caching
  });
  return response.json();
}

export default async function Page() {
  const data = await getFreshData();
  return <div>{data.timestamp}</div>;
}`}
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Method 2: Route Segment Config
          </h3>
          <CodeBlock
            filename="page.tsx"
            code={`// Force dynamic rendering for the entire route
export const dynamic = 'force-dynamic';

// Or with revalidate = 0
export const revalidate = 0;

export default async function Page() {
  // All fetches in this route will be uncached
  const data = await fetchData();
  return <div>{data}</div>;
}`}
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Method 3: Using unstable_noStore
          </h3>
          <CodeBlock
            filename="page.tsx"
            code={`import { unstable_noStore as noStore } from 'next/cache';

export default async function Page() {
  noStore(); // Opt out of caching for this component

  const data = await fetchData();
  return <div>{data}</div>;
}`}
          />
        </div>
      </div>

      <ExplanationCard
        title="Performance Considerations"
        description="Skipping cache has trade-offs:"
        variant="warning"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Every request hits the data source (higher latency)</li>
          <li>Increased load on your API/database</li>
          <li>No CDN caching benefits</li>
          <li>Consider using ISR with short revalidation instead</li>
        </ul>
      </ExplanationCard>

      <ExplanationCard
        title="Best Practices"
        description="Tips for managing uncached data:"
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Only disable caching when truly necessary</li>
          <li>Consider using ISR with short revalidation (e.g., 1 second)</li>
          <li>Use streaming to improve perceived performance</li>
          <li>Implement proper error handling for slow responses</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
