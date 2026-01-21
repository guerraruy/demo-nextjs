import Link from 'next/link';
import { ExplanationCard } from '@/components/ui/explanation-card';

const patterns = [
  {
    name: 'Loading States',
    href: '/ui-patterns/loading',
    description: 'Use loading.tsx to show loading UI while content loads.',
    keyCode: 'loading.tsx',
  },
  {
    name: 'Error Handling',
    href: '/ui-patterns/error',
    description: 'Use error.tsx to gracefully handle and recover from errors.',
    keyCode: 'error.tsx',
  },
  {
    name: 'Not Found Pages',
    href: '/ui-patterns/not-found',
    description: 'Use not-found.tsx for custom 404 pages.',
    keyCode: 'not-found.tsx / notFound()',
  },
];

export default function UIPatternsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          UI Patterns
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Next.js provides special file conventions for common UI patterns like
          loading states, error boundaries, and 404 pages.
        </p>
      </div>

      <ExplanationCard
        title="Special Files in App Router"
        description="These files have special meaning in the app directory:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li><code>page.tsx</code> - Main content for a route</li>
          <li><code>layout.tsx</code> - Shared wrapper for route segment</li>
          <li><code>loading.tsx</code> - Loading UI (wraps page in Suspense)</li>
          <li><code>error.tsx</code> - Error boundary for the segment</li>
          <li><code>not-found.tsx</code> - 404 page for the segment</li>
          <li><code>template.tsx</code> - Like layout but remounts on navigation</li>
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
