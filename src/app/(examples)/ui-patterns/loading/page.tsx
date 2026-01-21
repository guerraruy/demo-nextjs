import { Suspense } from 'react';
import Link from 'next/link';
import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';
import { ServerTimestamp } from '@/components/ui/timestamp';
import { delay } from '@/lib/mock-data';

// Artificially slow component to trigger loading state
async function SlowContent() {
  await delay(2000); // 2 second delay

  return (
    <div className="space-y-4">
      <ServerTimestamp variant="render" />
      <p className="text-gray-600 dark:text-gray-400">
        This content took 2 seconds to load. The loading.tsx file provided the
        skeleton UI you saw while waiting.
      </p>
      <div className="grid grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md text-center">
            <span className="text-2xl font-bold text-blue-600">Item {i}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LoadingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Loading States
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          The <code>loading.tsx</code> file automatically wraps your page in a
          Suspense boundary, showing a loading UI while the page content loads.
        </p>
      </div>

      <ExplanationCard
        title="How loading.tsx Works"
        description="loading.tsx creates an automatic Suspense boundary:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Create a <code>loading.tsx</code> file in any route folder</li>
          <li>Next.js wraps <code>page.tsx</code> in a Suspense boundary</li>
          <li>The loading UI shows while the page is streaming</li>
          <li>Works with Server Components and async data fetching</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Demonstration
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Click the link below to navigate away and back. You&apos;ll see the loading
          skeleton while this page loads (2 second artificial delay).
        </p>

        <div className="mb-6">
          <Link
            href="/ui-patterns"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            ← Go back to UI Patterns (then return here)
          </Link>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
            Slow Loading Content
          </h4>
          <Suspense fallback={
            <div className="animate-pulse space-y-2">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
            </div>
          }>
            <SlowContent />
          </Suspense>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            loading.tsx Implementation
          </h3>
          <CodeBlock
            filename="loading.tsx"
            code={`export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-1/3 mb-4" />
      <div className="h-4 bg-gray-200 rounded w-2/3 mb-2" />
      <div className="h-4 bg-gray-200 rounded w-1/2" />
    </div>
  );
}`}
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            File Structure
          </h3>
          <CodeBlock
            code={`app/dashboard/
├── loading.tsx    # Shows while page.tsx loads
├── page.tsx       # The actual page content
└── layout.tsx     # Optional layout`}
          />
        </div>
      </div>

      <ExplanationCard
        title="loading.tsx vs Suspense"
        description="When to use each approach:"
        variant="success"
      >
        <div className="grid md:grid-cols-2 gap-4 mt-2">
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100 mb-2">Use loading.tsx when:</p>
            <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>You want full-page loading states</li>
              <li>Simple setup without manual Suspense</li>
              <li>Loading state applies to entire route</li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100 mb-2">Use Suspense when:</p>
            <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>You need granular loading boundaries</li>
              <li>Different parts load at different times</li>
              <li>You want to stream specific components</li>
            </ul>
          </div>
        </div>
      </ExplanationCard>
    </div>
  );
}
