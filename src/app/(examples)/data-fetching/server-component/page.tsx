import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';
import { ServerTimestamp } from '@/components/ui/timestamp';
import { PostCard } from '@/components/examples/data-display';
import { getPosts, getProducts } from '@/lib/mock-data';

// Force dynamic to always show fresh data
export const dynamic = 'force-dynamic';

export default async function ServerComponentPage() {
  // Parallel data fetching - both requests run simultaneously
  const [posts, products] = await Promise.all([
    getPosts(800),
    getProducts(600),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Server Component Data Fetching
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Server Components can fetch data directly using async/await. The data
          is fetched on the server before the HTML is sent to the client.
        </p>
      </div>

      <ExplanationCard
        title="How it Works"
        description="Server Components simplify data fetching:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Use async/await directly in components</li>
          <li>No useState or useEffect needed</li>
          <li>Data is available before the component renders</li>
          <li>JavaScript bundle size is smaller (no data-fetching code on client)</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Demonstration
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          This data was fetched on the server. The posts and products were fetched
          in parallel using Promise.all for optimal performance.
        </p>

        <div className="space-y-6">
          <ServerTimestamp variant="fetch" />

          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Posts ({posts.length})
            </h4>
            <div className="grid gap-3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Products ({products.length})
            </h4>
            <div className="grid gap-3 md:grid-cols-2">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-gray-100 dark:bg-gray-800 rounded-md p-4"
                >
                  <div className="flex justify-between items-start">
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {product.name}
                    </span>
                    <span className="text-green-600 font-bold">
                      ${product.price}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">{product.category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Implementation
        </h3>
        <CodeBlock
          filename="page.tsx"
          code={`// Server Component (default in app directory)
export default async function Page() {
  // Parallel data fetching for better performance
  const [posts, products] = await Promise.all([
    getPosts(),
    getProducts(),
  ]);

  return (
    <div>
      <h1>Posts</h1>
      {posts.map(post => <PostCard key={post.id} post={post} />)}

      <h1>Products</h1>
      {products.map(product => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}`}
        />
      </div>

      <ExplanationCard
        title="Parallel vs Sequential Fetching"
        description="Choose the right pattern for your use case:"
        variant="warning"
      >
        <div className="grid md:grid-cols-2 gap-4 mt-2">
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100 mb-2">Parallel (faster):</p>
            <pre className="text-xs bg-gray-900 text-gray-100 p-2 rounded">
{`const [a, b] = await Promise.all([
  fetchA(),
  fetchB(),
]);`}
            </pre>
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100 mb-2">Sequential (when needed):</p>
            <pre className="text-xs bg-gray-900 text-gray-100 p-2 rounded">
{`const user = await fetchUser(id);
const posts = await fetchPosts(user.id);`}
            </pre>
          </div>
        </div>
      </ExplanationCard>

      <ExplanationCard
        title="Best Practices"
        description="Tips for server-side data fetching:"
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Fetch data in the component that needs it</li>
          <li>Use Promise.all for independent requests</li>
          <li>Let Next.js deduplicate identical requests</li>
          <li>Consider streaming for slow data sources</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
