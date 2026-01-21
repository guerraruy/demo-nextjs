'use client';

import { useState } from 'react';
import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';

export default function ErrorPage() {
  const [shouldError, setShouldError] = useState(false);

  if (shouldError) {
    throw new Error('This is a demo error triggered by user action!');
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Error Handling
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          The <code>error.tsx</code> file creates an error boundary that catches
          errors and displays a fallback UI with recovery options.
        </p>
      </div>

      <ExplanationCard
        title="How error.tsx Works"
        description="error.tsx creates a React Error Boundary:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Must be a Client Component (<code>&apos;use client&apos;</code>)</li>
          <li>Receives <code>error</code> and <code>reset</code> props</li>
          <li>Catches errors in the route segment and children</li>
          <li>Allows recovery without full page reload</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Demonstration
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Click the button below to trigger an error. The error.tsx boundary will
          catch it and display a recovery UI.
        </p>

        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md p-4 mb-4">
          <p className="text-sm text-red-700 dark:text-red-300 mb-3">
            <strong>Warning:</strong> This will throw an error and show the error boundary.
            You can recover by clicking &quot;Try again&quot;.
          </p>
          <button
            onClick={() => setShouldError(true)}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
          >
            Trigger Error
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            error.tsx Implementation
          </h3>
          <CodeBlock
            filename="error.tsx"
            code={`'use client'; // Error boundaries must be Client Components

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="error-container">
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>
      <button onClick={reset}>Try again</button>
    </div>
  );
}`}
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            File Structure
          </h3>
          <CodeBlock
            code={`app/dashboard/
├── error.tsx      # Catches errors from page.tsx and children
├── page.tsx       # If this throws, error.tsx catches it
└── settings/
    └── page.tsx   # Errors here bubble up to parent error.tsx`}
          />
        </div>
      </div>

      <ExplanationCard
        title="Error Boundary Scope"
        description="Understanding where errors are caught:"
        variant="warning"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>error.tsx catches errors from page.tsx in the same folder</li>
          <li>It also catches errors from child route segments</li>
          <li>It does NOT catch errors in layout.tsx (use global-error.tsx)</li>
          <li>Nested error.tsx files catch errors at their level</li>
        </ul>
      </ExplanationCard>

      <ExplanationCard
        title="global-error.tsx"
        description="For catching errors in the root layout:"
        variant="info"
      >
        <CodeBlock
          filename="app/global-error.tsx"
          code={`'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <h2>Something went wrong!</h2>
        <button onClick={reset}>Try again</button>
      </body>
    </html>
  );
}`}
        />
      </ExplanationCard>

      <ExplanationCard
        title="Best Practices"
        description="Tips for effective error handling:"
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Log errors to a monitoring service (Sentry, etc.)</li>
          <li>Provide meaningful error messages to users</li>
          <li>Offer recovery actions (retry, go back, contact support)</li>
          <li>Use error.digest for error tracking in production</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
