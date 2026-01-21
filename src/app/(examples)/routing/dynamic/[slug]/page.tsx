import Link from 'next/link';
import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';

interface Props {
  params: Promise<{ slug: string }>;
}

// Generate static paths for common examples
export async function generateStaticParams() {
  return [
    { slug: 'hello-world' },
    { slug: 'example-slug' },
    { slug: 'my-first-post' },
  ];
}

export default async function DynamicRoutePage({ params }: Props) {
  const { slug } = await params;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Dynamic Routes
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Dynamic routes allow you to create pages that match URL patterns with
          variable segments.
        </p>
      </div>

      <ExplanationCard
        title="Current Route Information"
        description="The slug parameter was extracted from the URL:"
        variant="info"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">URL Path:</span>
            <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm">
              /routing/dynamic/{slug}
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Slug Parameter:</span>
            <code className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded text-sm font-bold">
              {slug}
            </code>
          </div>
        </div>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Try Different Slugs
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Click on different links or type your own slug in the URL:
        </p>

        <div className="flex flex-wrap gap-2">
          {['hello-world', 'my-first-post', 'another-example', 'custom-slug'].map((s) => (
            <Link
              key={s}
              href={`/routing/dynamic/${s}`}
              className={`px-3 py-2 rounded-md text-sm transition-colors ${
                slug === s
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {s}
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          File Structure
        </h3>
        <CodeBlock
          code={`src/app/routing/dynamic/[slug]/page.tsx
                        ^^^^
                        This creates a dynamic segment`}
        />
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Implementation
        </h3>
        <CodeBlock
          filename="[slug]/page.tsx"
          code={`interface Props {
  params: Promise<{ slug: string }>;
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  // Use the slug to fetch data or render content
  return (
    <div>
      <h1>Post: {slug}</h1>
    </div>
  );
}

// Optionally generate static paths at build time
export async function generateStaticParams() {
  // Fetch all possible slugs
  const posts = await fetchPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}`}
        />
      </div>

      <ExplanationCard
        title="Use Cases"
        description="Dynamic routes are perfect for:"
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Blog posts: <code>/blog/[slug]</code></li>
          <li>User profiles: <code>/users/[id]</code></li>
          <li>Product pages: <code>/products/[productId]</code></li>
          <li>Categories: <code>/category/[name]</code></li>
        </ul>
      </ExplanationCard>

      <ExplanationCard
        title="generateStaticParams"
        description="Pre-render dynamic routes at build time:"
        variant="info"
      >
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Use <code>generateStaticParams</code> to specify which dynamic routes
          should be generated at build time. Routes not in the list can be
          generated on-demand (with optional fallback behavior).
        </p>
      </ExplanationCard>
    </div>
  );
}
