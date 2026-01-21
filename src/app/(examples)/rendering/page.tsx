import Link from 'next/link';
import { ExplanationCard } from '@/components/ui/explanation-card';

const strategies = [
  {
    name: 'Server-Side Rendering (SSR)',
    href: '/rendering/ssr',
    description: 'Generate HTML on each request. Best for personalized or frequently changing content.',
    keyCode: "export const dynamic = 'force-dynamic'",
  },
  {
    name: 'Static Site Generation (SSG)',
    href: '/rendering/ssg',
    description: 'Generate HTML at build time. Best for content that rarely changes.',
    keyCode: '// Default behavior - no special config needed',
  },
  {
    name: 'Incremental Static Regeneration (ISR)',
    href: '/rendering/isr',
    description: 'Static generation with background updates. Best for content that changes periodically.',
    keyCode: 'export const revalidate = 60',
  },
  {
    name: 'Client-Side Rendering (CSR)',
    href: '/rendering/csr',
    description: 'Fetch data in the browser after initial page load. Best for highly interactive, user-specific content.',
    keyCode: "'use client' + useEffect",
  },
];

export default function RenderingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Rendering Strategies
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Next.js provides multiple rendering strategies to optimize your application
          for different use cases. Each strategy has its own trade-offs between
          performance, freshness, and server load.
        </p>
      </div>

      <ExplanationCard
        title="How to observe the difference"
        description="Each example page shows a timestamp. Refresh the page multiple times and observe when the timestamp changes:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li><strong>SSR:</strong> Timestamp changes on every refresh</li>
          <li><strong>SSG:</strong> Timestamp stays the same (until rebuild)</li>
          <li><strong>ISR:</strong> Timestamp updates after the revalidation period</li>
          <li><strong>CSR:</strong> Timestamp changes on every refresh (client-side)</li>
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
