import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';
import { ServerTimestamp } from '@/components/ui/timestamp';
import { getPosts, generateRandomNumber } from '@/lib/mock-data';

// SSG is the default - no special export needed
// This page will be generated at build time

export default async function SSGPage() {
  const posts = await getPosts(200);
  const randomNumber = generateRandomNumber();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Static Site Generation (SSG)
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          This page was generated at build time. The HTML is pre-rendered and served
          as a static file, making it extremely fast.
        </p>
      </div>

      <ExplanationCard
        title="How it works"
        description="SSG pre-renders pages at build time. The generated HTML is cached and reused for every request."
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>HTML is generated once at build time</li>
          <li>Served as static files - extremely fast</li>
          <li>Can be cached by CDN for global distribution</li>
          <li>Data may become stale between deployments</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Demonstration
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Refresh this page multiple times. In production, the timestamp and random number
          will stay the same because the page was generated at build time.
        </p>
        <p className="text-sm text-yellow-600 dark:text-yellow-400 mb-4">
          Note: In development mode, pages are re-rendered on each request for convenience.
        </p>

        <div className="space-y-4">
          <ServerTimestamp variant="build" />

          <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">Random number generated at build:</p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">{randomNumber}</p>
          </div>

          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Posts fetched at build time ({posts.length} posts):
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
          filename="app/rendering/ssg/page.tsx"
          code={`// SSG is the default behavior - no special config needed

export default async function SSGPage() {
  // This runs once at build time
  const posts = await getPosts();
  const randomNumber = generateRandomNumber();

  return (
    <div>
      <p>Random: {randomNumber}</p>
      <p>Built at: {new Date().toISOString()}</p>
      {posts.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  );
}`}
        />
      </div>

      <ExplanationCard
        title="When to use SSG"
        description="SSG is perfect for content that doesn't change frequently and doesn't require personalization."
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Marketing pages and landing pages</li>
          <li>Blog posts and documentation</li>
          <li>Product catalogs (without live inventory)</li>
          <li>About pages and static content</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
