import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[400px] flex items-center justify-center">
      <div className="text-center p-8 max-w-md">
        <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-yellow-600 dark:text-yellow-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Resource Not Found
        </h2>

        <p className="text-gray-600 dark:text-gray-400 mb-2">
          This is the <code>not-found.tsx</code> for the /ui-patterns/not-found route.
        </p>

        <p className="text-sm text-gray-500 dark:text-gray-500 mb-6">
          The <code>notFound()</code> function was called, triggering this UI.
        </p>

        <div className="flex gap-3 justify-center">
          <Link
            href="/ui-patterns/not-found"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Go back to example
          </Link>
          <Link
            href="/ui-patterns"
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            UI Patterns
          </Link>
        </div>
      </div>
    </div>
  );
}
