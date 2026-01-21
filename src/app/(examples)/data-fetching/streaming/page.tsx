import { Suspense } from 'react';
import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';
import { ServerTimestamp } from '@/components/ui/timestamp';
import { getPosts, getProducts, getUsers } from '@/lib/mock-data';

// Force dynamic to demonstrate streaming
export const dynamic = 'force-dynamic';

// Slow data component
async function SlowPosts() {
  const posts = await getPosts(2000); // 2 second delay
  return (
    <div className="space-y-2">
      <ServerTimestamp variant="fetch" label="Posts loaded at" />
      {posts.map((post) => (
        <div key={post.id} className="bg-gray-100 dark:bg-gray-800 p-3 rounded-md">
          <p className="font-medium text-gray-900 dark:text-gray-100">{post.title}</p>
          <p className="text-sm text-gray-500">By {post.author}</p>
        </div>
      ))}
    </div>
  );
}

// Medium speed data component
async function MediumProducts() {
  const products = await getProducts(1000); // 1 second delay
  return (
    <div className="space-y-2">
      <ServerTimestamp variant="fetch" label="Products loaded at" />
      {products.map((product) => (
        <div key={product.id} className="bg-gray-100 dark:bg-gray-800 p-3 rounded-md">
          <div className="flex justify-between">
            <span className="font-medium text-gray-900 dark:text-gray-100">{product.name}</span>
            <span className="text-green-600">${product.price}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// Fast data component
async function FastUsers() {
  const users = await getUsers(); // 400ms delay
  return (
    <div className="space-y-2">
      <ServerTimestamp variant="fetch" label="Users loaded at" />
      {users.map((user) => (
        <div key={user.id} className="bg-gray-100 dark:bg-gray-800 p-3 rounded-md">
          <p className="font-medium text-gray-900 dark:text-gray-100">{user.name}</p>
          <p className="text-sm text-gray-500">{user.role}</p>
        </div>
      ))}
    </div>
  );
}

function LoadingSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-2 animate-pulse">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="bg-gray-200 dark:bg-gray-700 h-16 rounded-md" />
      ))}
    </div>
  );
}

export default function StreamingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Streaming with Suspense
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Streaming allows you to progressively render parts of your page as data
          becomes available, improving perceived performance.
        </p>
      </div>

      <ExplanationCard
        title="How Streaming Works"
        description="Suspense enables streaming HTML from the server:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Wrap slow components in Suspense boundaries</li>
          <li>Server sends the fallback UI immediately</li>
          <li>When data is ready, the actual content streams in</li>
          <li>No JavaScript needed for initial render</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Demonstration
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Watch how each section loads independently. Users (fast) appear first,
          then Products (medium), and finally Posts (slow). Each has different
          artificial delays to demonstrate streaming.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Users (~400ms)
            </h4>
            <Suspense fallback={<LoadingSkeleton />}>
              <FastUsers />
            </Suspense>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Products (~1s)
            </h4>
            <Suspense fallback={<LoadingSkeleton rows={4} />}>
              <MediumProducts />
            </Suspense>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Posts (~2s)
            </h4>
            <Suspense fallback={<LoadingSkeleton />}>
              <SlowPosts />
            </Suspense>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Implementation
        </h3>
        <CodeBlock
          filename="page.tsx"
          code={`import { Suspense } from 'react';

// Slow async component
async function SlowData() {
  const data = await fetchSlowData(); // Takes 2 seconds
  return <DataDisplay data={data} />;
}

// Loading skeleton
function LoadingSkeleton() {
  return <div className="animate-pulse bg-gray-200 h-20 rounded" />;
}

export default function Page() {
  return (
    <div>
      <h1>Dashboard</h1>

      {/* Fast content renders immediately */}
      <QuickStats />

      {/* Slow content streams in later */}
      <Suspense fallback={<LoadingSkeleton />}>
        <SlowData />
      </Suspense>
    </div>
  );
}`}
        />
      </div>

      <ExplanationCard
        title="loading.tsx vs Suspense"
        description="Two ways to handle loading states:"
        variant="info"
      >
        <div className="grid md:grid-cols-2 gap-4 mt-2">
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100 mb-2">loading.tsx:</p>
            <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>Automatic for entire route segment</li>
              <li>Wraps page.tsx in Suspense</li>
              <li>Good for full-page loading</li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100 mb-2">Suspense:</p>
            <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>Manual, fine-grained control</li>
              <li>Wrap specific components</li>
              <li>Good for partial streaming</li>
            </ul>
          </div>
        </div>
      </ExplanationCard>

      <ExplanationCard
        title="Benefits of Streaming"
        description="Why use streaming in your applications:"
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Faster Time to First Byte (TTFB)</li>
          <li>Better perceived performance</li>
          <li>Prioritize critical content</li>
          <li>Handle slow data sources gracefully</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
