import Link from 'next/link';
import { ExplanationCard } from '@/components/ui/explanation-card';

const strategies = [
  {
    name: 'Data Cache',
    href: '/caching/data-cache',
    description: 'Understand how Next.js caches fetch() requests by default.',
    keyCode: "fetch(url) // Cached by default",
  },
  {
    name: 'Revalidation',
    href: '/caching/revalidate',
    description: 'Learn about time-based and on-demand cache revalidation.',
    keyCode: "revalidatePath() / revalidateTag()",
  },
  {
    name: 'No Store',
    href: '/caching/no-store',
    description: 'Opt out of caching for always-fresh data.',
    keyCode: "fetch(url, { cache: 'no-store' })",
  },
];

export default function CachingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Caching Strategies
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Next.js has a powerful caching system that helps optimize your application.
          Understanding how caching works is crucial for building performant apps.
        </p>
      </div>

      <ExplanationCard
        title="Next.js Caching Overview"
        description="Next.js provides multiple layers of caching:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li><strong>Request Memoization:</strong> Deduplicates fetch requests in a single render</li>
          <li><strong>Data Cache:</strong> Persists data across requests and deployments</li>
          <li><strong>Full Route Cache:</strong> Caches rendered HTML and RSC payloads</li>
          <li><strong>Router Cache:</strong> Client-side cache for navigation</li>
        </ul>
      </ExplanationCard>

      <div className="grid gap-4">
        {strategies.map((strategy) => (
          <Link
            key={strategy.href}
            href={strategy.href}
            className="block p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              {strategy.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              {strategy.description}
            </p>
            <code className="text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-blue-600 dark:text-blue-400">
              {strategy.keyCode}
            </code>
          </Link>
        ))}
      </div>
    </div>
  );
}
