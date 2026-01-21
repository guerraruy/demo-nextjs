import Link from 'next/link';
import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';

export default function RouteGroupsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Route Groups
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Route groups allow you to organize routes without affecting the URL structure.
          Wrap a folder name in parentheses <code>(folder)</code> to create a route group.
        </p>
      </div>

      <ExplanationCard
        title="This Demo Uses Route Groups!"
        description="You're currently viewing a page inside a route group:"
        variant="info"
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">File Path:</span>
            <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm">
              src/app/<span className="text-blue-600 dark:text-blue-400 font-bold">(examples)</span>/routing/groups/page.tsx
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">URL Path:</span>
            <code className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-2 py-1 rounded text-sm font-bold">
              /routing/groups
            </code>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            Notice how <code>(examples)</code> doesn&apos;t appear in the URL!
          </p>
        </div>
      </ExplanationCard>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Project Structure Example
        </h3>
        <CodeBlock
          code={`src/app/
├── (examples)/          # Route group - doesn't affect URL
│   ├── layout.tsx       # Shared layout for all examples
│   ├── rendering/       # URL: /rendering
│   ├── caching/         # URL: /caching
│   ├── routing/         # URL: /routing
│   │   └── groups/      # URL: /routing/groups (this page!)
│   ├── data-fetching/   # URL: /data-fetching
│   └── ui-patterns/     # URL: /ui-patterns
│
├── (marketing)/         # Another route group example
│   ├── layout.tsx       # Different layout for marketing
│   ├── about/           # URL: /about
│   └── contact/         # URL: /contact
│
└── page.tsx             # URL: / (home page)`}
        />
      </div>

      <ExplanationCard
        title="Key Benefits"
        description="Route groups solve several organizational challenges:"
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-2">
          <li>
            <strong>Organize routes logically</strong> - Group related routes together without
            affecting their URLs
          </li>
          <li>
            <strong>Multiple root layouts</strong> - Different sections of your app can have
            completely different layouts
          </li>
          <li>
            <strong>Selective loading/error UI</strong> - Apply loading.tsx and error.tsx to
            specific groups
          </li>
          <li>
            <strong>Code organization</strong> - Keep related routes, components, and logic
            together
          </li>
        </ul>
      </ExplanationCard>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Multiple Root Layouts
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          One powerful use case is having different layouts for different sections:
        </p>
        <CodeBlock
          code={`src/app/
├── (shop)/
│   ├── layout.tsx       # E-commerce layout with cart
│   ├── products/        # URL: /products
│   └── checkout/        # URL: /checkout
│
├── (dashboard)/
│   ├── layout.tsx       # Admin layout with sidebar
│   ├── analytics/       # URL: /analytics
│   └── settings/        # URL: /settings
│
└── layout.tsx           # Root layout (minimal, shared by all)`}
        />
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Creating a Route Group
        </h3>
        <CodeBlock
          filename="(group-name)/layout.tsx"
          code={`// This layout applies only to routes inside (group-name)
export default function GroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="group-specific-wrapper">
      <nav>{/* Group-specific navigation */}</nav>
      <main>{children}</main>
    </div>
  );
}`}
        />
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Example: This App&apos;s Route Groups
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          All the example pages in this demo are organized under the <code>(examples)</code> route group.
          This allows them to share a common layout with the sidebar navigation you see on the left.
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Inside (examples)</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>
                <Link href="/rendering" className="text-blue-600 dark:text-blue-400 hover:underline">
                  /rendering
                </Link>
              </li>
              <li>
                <Link href="/caching" className="text-blue-600 dark:text-blue-400 hover:underline">
                  /caching
                </Link>
              </li>
              <li>
                <Link href="/routing" className="text-blue-600 dark:text-blue-400 hover:underline">
                  /routing
                </Link>
              </li>
              <li>
                <Link href="/data-fetching" className="text-blue-600 dark:text-blue-400 hover:underline">
                  /data-fetching
                </Link>
              </li>
            </ul>
            <p className="text-xs text-gray-500 mt-2">
              All share the same sidebar layout
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Outside (examples)</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>
                <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
                  / (home)
                </Link>
              </li>
            </ul>
            <p className="text-xs text-gray-500 mt-2">
              Uses a different, simpler layout
            </p>
          </div>
        </div>
      </div>

      <ExplanationCard
        title="Naming Convention"
        description="Route group names are for organization only:"
        variant="warning"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Must be wrapped in parentheses: <code>(name)</code></li>
          <li>Can use any valid folder name characters</li>
          <li>Common patterns: <code>(marketing)</code>, <code>(shop)</code>, <code>(auth)</code>, <code>(dashboard)</code></li>
          <li>The name should describe the purpose of the grouped routes</li>
          <li>Avoid conflicts: two route groups can&apos;t have the same child routes</li>
        </ul>
      </ExplanationCard>

      <ExplanationCard
        title="Important Considerations"
        description="Things to keep in mind when using route groups:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>
            Routes in different groups that resolve to the same URL path will cause a conflict
          </li>
          <li>
            Each route group can have its own <code>layout.tsx</code>, <code>loading.tsx</code>, and <code>error.tsx</code>
          </li>
          <li>
            Navigating between route groups with different layouts causes a full page reload
          </li>
          <li>
            Route groups are purely organizational - they have no runtime impact
          </li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
