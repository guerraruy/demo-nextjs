import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';

export default async function NotFoundPage({
  searchParams,
}: {
  searchParams: Promise<{ trigger?: string }>;
}) {
  const params = await searchParams;

  // Trigger notFound() if the query param is present
  if (params.trigger === 'true') {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Not Found Pages
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          The <code>not-found.tsx</code> file provides a custom 404 page, and
          the <code>notFound()</code> function lets you trigger it programmatically.
        </p>
      </div>

      <ExplanationCard
        title="Two Ways to Show 404"
        description="Next.js provides two mechanisms for 404 pages:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li><code>not-found.tsx</code> - Custom 404 UI for a route segment</li>
          <li><code>notFound()</code> - Function to trigger 404 programmatically</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Demonstration
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Click the links below to see different ways of triggering 404 pages:
        </p>

        <div className="space-y-4">
          <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-4">
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
              1. Visit a non-existent route
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              This shows the root not-found.tsx:
            </p>
            <Link
              href="/this-page-does-not-exist"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Visit /this-page-does-not-exist →
            </Link>
          </div>

          <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-4">
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
              2. Trigger notFound() function
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              This triggers the segment&apos;s not-found.tsx programmatically:
            </p>
            <Link
              href="/ui-patterns/not-found?trigger=true"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Visit this page with ?trigger=true →
            </Link>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            not-found.tsx Implementation
          </h3>
          <CodeBlock
            filename="not-found.tsx"
            code={`import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold mb-4">Page Not Found</h2>
      <p className="text-gray-600 mb-6">
        Could not find the requested resource.
      </p>
      <Link
        href="/"
        className="text-blue-600 hover:underline"
      >
        Return Home
      </Link>
    </div>
  );
}`}
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Using notFound() Function
          </h3>
          <CodeBlock
            filename="page.tsx"
            code={`import { notFound } from 'next/navigation';

async function getPost(id: string) {
  const post = await db.posts.find(id);
  if (!post) {
    notFound(); // Triggers the nearest not-found.tsx
  }
  return post;
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPost(id);

  return <Article post={post} />;
}`}
          />
        </div>
      </div>

      <ExplanationCard
        title="Hierarchy of not-found.tsx"
        description="How Next.js resolves 404 pages:"
        variant="info"
      >
        <CodeBlock
          code={`app/
├── not-found.tsx        # Root 404 (fallback)
├── blog/
│   ├── not-found.tsx    # Blog-specific 404
│   └── [slug]/
│       └── page.tsx     # If notFound() called here,
│                        # shows blog/not-found.tsx`}
        />
      </ExplanationCard>

      <ExplanationCard
        title="Common Use Cases"
        description="When to use notFound():"
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Dynamic routes where the resource doesn&apos;t exist</li>
          <li>After checking database for a record</li>
          <li>When user doesn&apos;t have permission to view content</li>
          <li>Deprecated or removed pages</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
