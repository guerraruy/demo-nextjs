import Link from 'next/link';
import { ExplanationCard } from '@/components/ui/explanation-card';

const features = [
  {
    name: 'Dynamic Routes',
    href: '/routing/dynamic/hello-world',
    description: 'Create routes with dynamic segments that can match any value.',
    keyCode: '[slug]/page.tsx',
    examples: ['/routing/dynamic/hello', '/routing/dynamic/my-post'],
  },
  {
    name: 'Catch-All Routes',
    href: '/routing/catch-all/docs/getting-started/intro',
    description: 'Match multiple path segments with a single route.',
    keyCode: '[...path]/page.tsx',
    examples: ['/routing/catch-all/a', '/routing/catch-all/a/b/c'],
  },
  {
    name: 'Route Groups',
    href: '/routing/groups',
    description: 'Organize routes without affecting the URL structure.',
    keyCode: '(folder)/page.tsx',
    examples: ['(examples), (marketing), (dashboard)'],
  },
  {
    name: 'Parallel Routes',
    href: '/routing/parallel',
    description: 'Render multiple pages simultaneously in the same layout.',
    keyCode: '@slot/page.tsx',
    examples: ['@analytics, @metrics in same view'],
  },
];

export default function RoutingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Routing Features
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Next.js App Router provides powerful routing capabilities built on top
          of React Server Components. Explore different routing patterns below.
        </p>
      </div>

      <ExplanationCard
        title="App Router Basics"
        description="The App Router uses a file-system based router:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li><code>page.tsx</code> - Makes a route publicly accessible</li>
          <li><code>layout.tsx</code> - Shared UI for a segment and its children</li>
          <li><code>loading.tsx</code> - Loading UI for a segment</li>
          <li><code>error.tsx</code> - Error UI for a segment</li>
          <li><code>(folder)</code> - Route group (doesn&apos;t affect URL)</li>
          <li><code>[param]</code> - Dynamic segment</li>
          <li><code>[...param]</code> - Catch-all segment</li>
          <li><code>@slot</code> - Parallel route slot</li>
        </ul>
      </ExplanationCard>

      <div className="grid gap-4">
        {features.map((feature) => (
          <Link
            key={feature.href}
            href={feature.href}
            className="block p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              {feature.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              {feature.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-3">
              <code className="text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-blue-600 dark:text-blue-400">
                {feature.keyCode}
              </code>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-500">
              Try: {feature.examples.join(', ')}
            </p>
          </Link>
        ))}
      </div>

      <ExplanationCard
        title="Route Groups in Action"
        description="This demo uses route groups to organize examples:"
        variant="success"
      >
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          The <code>(examples)</code> folder groups all example routes together
          with a shared layout, but doesn&apos;t add &quot;examples&quot; to the URL path.
          So <code>/rendering</code> maps to <code>src/app/(examples)/rendering/page.tsx</code>.
        </p>
        <Link
          href="/routing/groups"
          className="text-sm text-green-600 dark:text-green-400 hover:underline font-medium"
        >
          Learn more about route groups →
        </Link>
      </ExplanationCard>
    </div>
  );
}
