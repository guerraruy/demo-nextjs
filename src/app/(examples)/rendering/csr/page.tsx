'use client';

import { useState, useEffect } from 'react';
import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';
import { Timestamp } from '@/components/ui/timestamp';

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

export default function CSRPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [randomNumber, setRandomNumber] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchTime, setFetchTime] = useState<string>('');

  useEffect(() => {
    async function fetchData() {
      setLoading(true);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Generate data on the client
      const mockPosts: Post[] = [
        { id: 1, title: 'Getting Started with Next.js', content: 'Learn the basics...', author: 'Jane' },
        { id: 2, title: 'Understanding Server Components', content: 'Deep dive...', author: 'John' },
        { id: 3, title: 'Caching Strategies', content: 'Optimize your app...', author: 'Alice' },
      ];

      setPosts(mockPosts);
      setRandomNumber(Math.floor(Math.random() * 1000));
      setFetchTime(new Date().toISOString());
      setLoading(false);
    }

    fetchData();
  }, []);

  const refetch = () => {
    setLoading(true);
    setTimeout(() => {
      setRandomNumber(Math.floor(Math.random() * 1000));
      setFetchTime(new Date().toISOString());
      setLoading(false);
    }, 500);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Client-Side Rendering (CSR)
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          This page fetches data in the browser after the initial page load. The server
          sends a minimal HTML shell, and JavaScript populates the content.
        </p>
      </div>

      <ExplanationCard
        title="How it works"
        description="CSR sends minimal HTML to the browser, then JavaScript fetches data and renders the content on the client."
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Server sends empty shell (loading state)</li>
          <li>JavaScript runs in browser and fetches data</li>
          <li>Content renders after data is received</li>
          <li>Ideal for highly interactive, user-specific content</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Demonstration
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Notice the loading state when you first visit or click the refetch button.
          The data is fetched entirely on the client side.
        </p>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-4 items-center">
            {fetchTime && <Timestamp time={fetchTime} variant="fetch" label="Client fetched at" />}
            <button
              onClick={refetch}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              {loading ? 'Loading...' : 'Refetch Data'}
            </button>
          </div>

          {loading ? (
            <div className="space-y-4">
              <div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-20 rounded-md" />
              <div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-32 rounded-md" />
            </div>
          ) : (
            <>
              <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">Random number (client-generated):</p>
                <p className="text-3xl font-bold text-red-600 dark:text-red-400">{randomNumber}</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Posts fetched on client ({posts.length} posts):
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
            </>
          )}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Implementation
        </h3>
        <CodeBlock
          filename="app/rendering/csr/page.tsx"
          code={`'use client';

import { useState, useEffect } from 'react';

export default function CSRPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch('/api/posts');
      const data = await response.json();
      setPosts(data);
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) return <LoadingSkeleton />;

  return (
    <div>
      <p>Fetched at: {new Date().toISOString()}</p>
      {posts.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  );
}`}
        />
      </div>

      <ExplanationCard
        title="When to use CSR"
        description="CSR is best for highly interactive content that depends on user state or doesn't need SEO."
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>User dashboards with real-time updates</li>
          <li>Interactive applications (chat, editors)</li>
          <li>Content behind authentication</li>
          <li>Features requiring browser APIs</li>
        </ul>
      </ExplanationCard>

      <ExplanationCard
        title="Trade-offs"
        description="CSR has some disadvantages to consider:"
        variant="warning"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Initial page shows loading state (not great for UX)</li>
          <li>Search engines may not index dynamically loaded content</li>
          <li>Requires JavaScript to be enabled</li>
          <li>More work for the user&apos;s browser</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
