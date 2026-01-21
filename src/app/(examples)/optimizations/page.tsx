import Link from 'next/link';
import { ExplanationCard } from '@/components/ui/explanation-card';

const optimizations = [
  {
    name: 'Image Optimization',
    href: '/optimizations/images',
    description: 'Automatic image optimization with next/image for better performance.',
    keyCode: "import Image from 'next/image'",
  },
  {
    name: 'Font Optimization',
    href: '/optimizations/fonts',
    description: 'Automatic font optimization with next/font for zero layout shift.',
    keyCode: "import { Inter } from 'next/font/google'",
  },
  {
    name: 'Metadata API',
    href: '/optimizations/metadata',
    description: 'SEO-friendly metadata with the Metadata API.',
    keyCode: 'export const metadata = { ... }',
  },
];

export default function OptimizationsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Built-in Optimizations
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Next.js includes powerful optimizations out of the box for images,
          fonts, and metadata to improve performance and SEO.
        </p>
      </div>

      <ExplanationCard
        title="Why Optimization Matters"
        description="Performance directly impacts user experience:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Images often account for most of a page&apos;s weight</li>
          <li>Unoptimized fonts cause layout shift (bad CLS score)</li>
          <li>Proper metadata improves SEO and social sharing</li>
          <li>Core Web Vitals affect search rankings</li>
        </ul>
      </ExplanationCard>

      <div className="grid gap-4">
        {optimizations.map((opt) => (
          <Link
            key={opt.href}
            href={opt.href}
            className="block p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              {opt.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              {opt.description}
            </p>
            <code className="text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-blue-600 dark:text-blue-400">
              {opt.keyCode}
            </code>
          </Link>
        ))}
      </div>
    </div>
  );
}
