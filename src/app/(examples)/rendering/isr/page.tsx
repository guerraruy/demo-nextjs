import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';
import { ServerTimestamp } from '@/components/ui/timestamp';
import { getPosts, generateRandomNumber, getVisitorCount } from '@/lib/mock-data';

// Revalidate this page every 10 seconds
export const revalidate = 10;

export default async function ISRPage() {
  const posts = await getPosts(200);
  const randomNumber = generateRandomNumber();
  const visitorCount = getVisitorCount();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Incremental Static Regeneration (ISR)
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          This page combines the benefits of static generation with the ability to
          update content without rebuilding the entire site.
        </p>
      </div>

      <ExplanationCard
        title="How it works"
        description="ISR serves static pages but regenerates them in the background after the revalidation period expires."
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Initial request serves cached static page</li>
          <li>After revalidation time, background regeneration starts</li>
          <li>Next request gets the newly generated page</li>
          <li>Combines static speed with data freshness</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Demonstration
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          This page revalidates every <strong>10 seconds</strong>. Wait 10+ seconds
          and refresh to see the timestamp update.
        </p>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-4">
            <ServerTimestamp variant="render" />
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-orange-100 dark:bg-orange-900/30">
              <span className="text-sm font-medium text-orange-700 dark:text-orange-300">
                Revalidates every: 10 seconds
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">Random number:</p>
              <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{randomNumber}</p>
            </div>
            <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">Simulated visitor count:</p>
              <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{visitorCount}</p>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Posts ({posts.length} posts):
            </p>
            <ul className="space-y-2">
              {posts.map((post) => (
                <li
                  key={post.id}
                  className="bg-gray-100 dark:bg-gray-800 rounded-md p-3"
                >
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {post.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Implementation
        </h3>
        <CodeBlock
          filename="app/rendering/isr/page.tsx"
          code={`// Revalidate this page every 10 seconds
export const revalidate = 10;

export default async function ISRPage() {
  // Data is fetched at build time and after revalidation
  const posts = await getPosts();
  const visitorCount = getVisitorCount();

  return (
    <div>
      <p>Visitor count: {visitorCount}</p>
      <p>Last updated: {new Date().toISOString()}</p>
      {posts.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  );
}`}
        />
      </div>

      <ExplanationCard
        title="When to use ISR"
        description="ISR is ideal when you need static performance but your content changes periodically."
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>News sites with articles that update hourly</li>
          <li>E-commerce with periodic price updates</li>
          <li>Social feeds that don&apos;t need real-time updates</li>
          <li>Dashboards with semi-fresh data requirements</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
