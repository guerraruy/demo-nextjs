import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';

export default function ParallelLayout({
  children,
  analytics,
  metrics,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  metrics: React.ReactNode;
}) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Parallel Routes
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Parallel routes allow you to simultaneously render multiple pages in the
          same layout. Each slot can have its own loading and error states.
        </p>
      </div>

      <ExplanationCard
        title="How Parallel Routes Work"
        description="Slots are defined using the @folder convention:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Create folders starting with @ (e.g., @analytics, @metrics)</li>
          <li>Each slot is passed as a prop to the parent layout</li>
          <li>Slots can be rendered independently with their own loading states</li>
          <li>Useful for dashboards, split views, and modals</li>
        </ul>
      </ExplanationCard>

      {/* Main content */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Main Content (children)
        </h3>
        {children}
      </div>

      {/* Parallel slots rendered side by side */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-4">
            @analytics Slot
          </h3>
          {analytics}
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
          <h3 className="font-semibold text-green-900 dark:text-green-100 mb-4">
            @metrics Slot
          </h3>
          {metrics}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          File Structure
        </h3>
        <CodeBlock
          code={`src/app/routing/parallel/
├── layout.tsx          # Receives all slots as props
├── page.tsx            # Main content (children)
├── @analytics/
│   └── page.tsx        # Analytics slot content
└── @metrics/
    └── page.tsx        # Metrics slot content`}
        />
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Layout Implementation
        </h3>
        <CodeBlock
          filename="layout.tsx"
          code={`export default function Layout({
  children,
  analytics,
  metrics,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  metrics: React.ReactNode;
}) {
  return (
    <div>
      <main>{children}</main>
      <aside>
        <div>{analytics}</div>
        <div>{metrics}</div>
      </aside>
    </div>
  );
}`}
        />
      </div>

      <ExplanationCard
        title="Use Cases"
        description="Parallel routes are useful for:"
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Dashboards with multiple independent widgets</li>
          <li>Split views (email list + email content)</li>
          <li>Modal routes that preserve background content</li>
          <li>Conditional rendering based on user state</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
