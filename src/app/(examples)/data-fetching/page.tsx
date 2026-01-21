import Link from 'next/link';
import { ExplanationCard } from '@/components/ui/explanation-card';

const patterns = [
  {
    name: 'Server Component Data Fetching',
    href: '/data-fetching/server-component',
    description: 'Fetch data directly in Server Components using async/await.',
    keyCode: 'async function Page() { const data = await fetch(...) }',
  },
  {
    name: 'Server Actions',
    href: '/data-fetching/server-actions',
    description: 'Handle form submissions and mutations with Server Actions.',
    keyCode: "'use server'",
  },
  {
    name: 'Streaming with Suspense',
    href: '/data-fetching/streaming',
    description: 'Stream UI from the server with loading states using Suspense.',
    keyCode: '<Suspense fallback={<Loading />}>',
  },
];

export default function DataFetchingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Data Fetching Patterns
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Next.js provides powerful patterns for fetching data on the server
          and handling mutations. Explore the different approaches below.
        </p>
      </div>

      <ExplanationCard
        title="Server-First Data Fetching"
        description="Next.js encourages fetching data on the server:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Server Components can fetch data directly with async/await</li>
          <li>No need for useEffect or client-side data fetching libraries</li>
          <li>Data is fetched closer to the source (lower latency)</li>
          <li>Sensitive data stays on the server (better security)</li>
        </ul>
      </ExplanationCard>

      <div className="grid gap-4">
        {patterns.map((pattern) => (
          <Link
            key={pattern.href}
            href={pattern.href}
            className="block p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              {pattern.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              {pattern.description}
            </p>
            <code className="text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-blue-600 dark:text-blue-400">
              {pattern.keyCode}
            </code>
          </Link>
        ))}
      </div>
    </div>
  );
}
