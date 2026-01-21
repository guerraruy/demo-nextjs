import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';
import { ServerTimestamp } from '@/components/ui/timestamp';
import { getPosts, generateRandomNumber } from '@/lib/mock-data';

// Force dynamic rendering - every request generates fresh HTML
export const dynamic = 'force-dynamic';

export default async function SSRPage() {
  const posts = await getPosts(200);
  const randomNumber = generateRandomNumber();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Server-Side Rendering (SSR)
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          This page is rendered on the server for every request. The HTML is generated
          fresh each time, ensuring the content is always up-to-date.
        </p>
      </div>

      <ExplanationCard
        title="How it works"
        description="SSR generates HTML on the server for each request. This means the data is always fresh, but the server must do work for every visitor."
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>HTML is generated on the server for each request</li>
          <li>Data is always fresh - no stale content</li>
          <li>Good for personalized or frequently changing content</li>
          <li>Higher server load compared to static pages</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Demonstration
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Refresh this page multiple times. The timestamp and random number will change
          on every refresh because the page is re-rendered on the server.
        </p>

        <div className="space-y-4">
          <ServerTimestamp variant="render" />

          <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">Random number generated on server:</p>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{randomNumber}</p>
          </div>

          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Posts fetched at render time ({posts.length} posts):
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
          filename="app/rendering/ssr/page.tsx"
          code={`// Force dynamic rendering - every request generates fresh HTML
export const dynamic = 'force-dynamic';

export default async function SSRPage() {
  // This runs on the server for every request
  const posts = await getPosts();
  const randomNumber = generateRandomNumber();

  return (
    <div>
      <p>Random: {randomNumber}</p>
      <p>Rendered at: {new Date().toISOString()}</p>
      {posts.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  );
}`}
        />
      </div>

      <ExplanationCard
        title="When to use SSR"
        description="SSR is ideal for pages that need fresh data on every request or contain personalized content."
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>User dashboards with real-time data</li>
          <li>Pages with user-specific content</li>
          <li>Search results pages</li>
          <li>E-commerce product pages with live inventory</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
