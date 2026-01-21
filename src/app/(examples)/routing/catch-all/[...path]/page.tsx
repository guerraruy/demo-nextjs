import Link from 'next/link';
import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';

interface Props {
  params: Promise<{ path: string[] }>;
}

export default async function CatchAllPage({ params }: Props) {
  const { path } = await params;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Catch-All Routes
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Catch-all routes can match any number of path segments, making them
          ideal for deeply nested content structures.
        </p>
      </div>

      <ExplanationCard
        title="Current Route Information"
        description="The path segments were extracted from the URL:"
        variant="info"
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Full Path:</span>
            <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm">
              /routing/catch-all/{path.join('/')}
            </code>
          </div>
          <div>
            <span className="text-sm text-gray-600 dark:text-gray-400 block mb-2">Path Segments:</span>
            <div className="flex flex-wrap gap-2">
              {path.map((segment, index) => (
                <div key={index} className="flex items-center gap-1">
                  <span className="text-xs text-gray-500">[{index}]</span>
                  <code className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded text-sm font-bold">
                    {segment}
                  </code>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Segment Count:</span>
            <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-2 py-1 rounded text-sm font-bold">
              {path.length}
            </span>
          </div>
        </div>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Breadcrumb Navigation
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Catch-all routes are great for building breadcrumb navigation:
        </p>

        <nav className="flex items-center space-x-2 text-sm">
          <Link href="/routing/catch-all/home" className="text-blue-600 dark:text-blue-400 hover:underline">
            Home
          </Link>
          {path.map((segment, index) => (
            <span key={index} className="flex items-center space-x-2">
              <span className="text-gray-400">/</span>
              <Link
                href={`/routing/catch-all/${path.slice(0, index + 1).join('/')}`}
                className={`hover:underline ${
                  index === path.length - 1
                    ? 'text-gray-900 dark:text-gray-100 font-medium'
                    : 'text-blue-600 dark:text-blue-400'
                }`}
              >
                {segment}
              </Link>
            </span>
          ))}
        </nav>
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Try Different Paths
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Click on different paths to see how the segments are captured:
        </p>

        <div className="flex flex-wrap gap-2">
          {[
            'one',
            'one/two',
            'docs/getting-started',
            'docs/api/reference/v2',
            'products/electronics/phones/iphone',
          ].map((p) => (
            <Link
              key={p}
              href={`/routing/catch-all/${p}`}
              className={`px-3 py-2 rounded-md text-sm transition-colors ${
                path.join('/') === p
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              /{p}
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          File Structure
        </h3>
        <CodeBlock
          code={`src/app/routing/catch-all/[...path]/page.tsx
                              ^^^^^^^^
                              Three dots make it catch-all`}
        />
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Implementation
        </h3>
        <CodeBlock
          filename="[...path]/page.tsx"
          code={`interface Props {
  params: Promise<{ path: string[] }>;
}

export default async function Page({ params }: Props) {
  const { path } = await params;
  // path is an array: ['docs', 'api', 'reference']

  return (
    <div>
      <h1>Path: {path.join(' > ')}</h1>
      <p>Depth: {path.length}</p>
    </div>
  );
}`}
        />
      </div>

      <ExplanationCard
        title="Catch-All vs Optional Catch-All"
        description="Two variations exist:"
        variant="info"
      >
        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <p><code>[...path]</code> - Requires at least one segment</p>
          <p><code>[[...path]]</code> - Also matches the root (optional)</p>
        </div>
      </ExplanationCard>

      <ExplanationCard
        title="Use Cases"
        description="Catch-all routes are perfect for:"
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Documentation: <code>/docs/[...slug]</code></li>
          <li>File browsers: <code>/files/[...path]</code></li>
          <li>Category hierarchies: <code>/shop/[...categories]</code></li>
          <li>CMS pages: <code>/pages/[...slug]</code></li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
