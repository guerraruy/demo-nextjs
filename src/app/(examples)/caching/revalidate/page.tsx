import { revalidatePath, revalidateTag } from 'next/cache';
import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';
import { ServerTimestamp } from '@/components/ui/timestamp';
import { getLastUpdated } from '@/lib/mock-data';

// Revalidate every 30 seconds (time-based)
export const revalidate = 30;

async function revalidateAction(type: 'path' | 'tag') {
  'use server';
  if (type === 'path') {
    revalidatePath('/caching/revalidate');
  } else {
    revalidateTag('revalidate-demo');
  }
}

export default async function RevalidatePage() {
  const lastUpdated = getLastUpdated();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Cache Revalidation
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Next.js provides two ways to revalidate cached data: time-based revalidation
          and on-demand revalidation.
        </p>
      </div>

      <ExplanationCard
        title="Two Types of Revalidation"
        description="Choose the right strategy based on your needs:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li><strong>Time-based:</strong> Automatically revalidate after a set period</li>
          <li><strong>On-demand:</strong> Manually trigger revalidation via code</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Time-Based Revalidation
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          This page is set to revalidate every <strong>30 seconds</strong>.
          The timestamp below will update after 30 seconds when you refresh.
        </p>

        <div className="space-y-4">
          <ServerTimestamp variant="render" />

          <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">Last data update:</p>
            <p className="font-mono text-lg text-gray-900 dark:text-gray-100">{lastUpdated}</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          On-Demand Revalidation
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Trigger revalidation manually using Server Actions. Click the buttons
          below and then refresh the page to see the updated data.
        </p>

        <div className="flex flex-wrap gap-4">
          <form action={revalidateAction.bind(null, 'path')}>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Revalidate by Path
            </button>
          </form>

          <form action={revalidateAction.bind(null, 'tag')}>
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              Revalidate by Tag
            </button>
          </form>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Time-Based Implementation
          </h3>
          <CodeBlock
            filename="page.tsx"
            code={`// Revalidate every 30 seconds
export const revalidate = 30;

export default async function Page() {
  const data = await fetchData();
  return <div>{data}</div>;
}

// Or at the fetch level:
const response = await fetch(url, {
  next: { revalidate: 30 }
});`}
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            On-Demand Implementation
          </h3>
          <CodeBlock
            filename="actions.ts"
            code={`'use server';

import { revalidatePath, revalidateTag } from 'next/cache';

// Revalidate a specific path
export async function revalidateByPath() {
  revalidatePath('/dashboard');
}

// Revalidate all data with a specific tag
export async function revalidateByTag() {
  revalidateTag('posts');
}

// Use in a Server Action or Route Handler
export async function updatePost(id: string, data: PostData) {
  await db.posts.update(id, data);
  revalidateTag('posts'); // Invalidate the cache
}`}
          />
        </div>
      </div>

      <ExplanationCard
        title="Choosing a Strategy"
        description="When to use each revalidation method:"
        variant="success"
      >
        <div className="grid md:grid-cols-2 gap-4 mt-2">
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100 mb-2">Time-based:</p>
            <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>Content updates on a schedule</li>
              <li>News feeds, blog posts</li>
              <li>Data freshness tolerance known</li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100 mb-2">On-demand:</p>
            <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>After form submissions</li>
              <li>Webhook triggers</li>
              <li>CMS content updates</li>
            </ul>
          </div>
        </div>
      </ExplanationCard>
    </div>
  );
}
