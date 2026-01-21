'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';

export default function ImagesPage() {
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());

  const handleImageLoad = (index: number) => {
    setLoadedImages(prev => new Set(prev).add(index));
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Image Optimization
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          The <code>next/image</code> component automatically optimizes images for
          better performance, including lazy loading, responsive sizing, and modern formats.
        </p>
      </div>

      <ExplanationCard
        title="next/image Features"
        description="Automatic optimizations include:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li><strong>Size Optimization:</strong> Serves correctly sized images for each device</li>
          <li><strong>Visual Stability:</strong> Prevents layout shift with automatic sizing</li>
          <li><strong>Faster Page Loads:</strong> Lazy loading with native browser support</li>
          <li><strong>Modern Formats:</strong> Serves WebP/AVIF when supported</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Demonstration
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          These images are loaded using next/image. Open DevTools Network tab to see
          the optimized formats and sizes being served.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Remote Image (Responsive)
            </h4>
            <div className="relative aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
              <Image
                src="https://picsum.photos/800/450"
                alt="Sample landscape image"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Uses <code>fill</code> and <code>sizes</code> for responsive images
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Fixed Size Image
            </h4>
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden inline-block">
              <Image
                src="https://picsum.photos/300/200"
                alt="Sample fixed size image"
                width={300}
                height={200}
                className="rounded-lg"
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Uses explicit <code>width</code> and <code>height</code>
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
            Image Grid (Lazy Loading)
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            Scroll down - images below the fold are lazy loaded. Watch the loading indicators:
          </p>
          <div className="mb-3 text-sm">
            <span className="text-gray-700 dark:text-gray-300">
              Images loaded: <strong className="text-blue-600 dark:text-blue-400">{loadedImages.size}/30</strong>
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 30 }, (_, i) => i + 1).map((i) => (
              <div key={i} className="relative aspect-square bg-gray-100 dark:bg-gray-800 rounded-md overflow-hidden">
                {!loadedImages.has(i) && (
                  <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center z-20">
                    <div className="text-gray-400 dark:text-gray-500 text-sm font-medium">
                      Loading...
                    </div>
                  </div>
                )}
                <Image
                  src={`https://picsum.photos/seed/${i}/400/400`}
                  alt={`Grid image ${i}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 33vw, 150px"
                  onLoad={() => handleImageLoad(i)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Basic Usage
          </h3>
          <CodeBlock
            filename="page.tsx"
            code={`import Image from 'next/image';

// Local image (imported)
import heroImage from './hero.jpg';

// Fixed size image
<Image
  src={heroImage}
  alt="Hero image"
  width={800}
  height={400}
/>

// Or with remote URL
<Image
  src="https://example.com/image.jpg"
  alt="Remote image"
  width={800}
  height={400}
/>`}
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Responsive Fill Mode
          </h3>
          <CodeBlock
            filename="page.tsx"
            code={`// Fill mode - image fills its container
<div className="relative aspect-video">
  <Image
    src="/hero.jpg"
    alt="Hero image"
    fill
    className="object-cover"
    sizes="(max-width: 768px) 100vw,
           (max-width: 1200px) 50vw,
           33vw"
  />
</div>`}
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Remote Images Config
          </h3>
          <CodeBlock
            filename="next.config.ts"
            code={`const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com',
        pathname: '/images/**',
      },
    ],
  },
};`}
          />
        </div>
      </div>

      <ExplanationCard
        title="Priority Loading"
        description="Use priority for LCP (Largest Contentful Paint) images:"
        variant="warning"
      >
        <CodeBlock
          code={`<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority  // Preloads the image
/>`}
        />
      </ExplanationCard>

      <ExplanationCard
        title="Best Practices"
        description="Tips for optimal image usage:"
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Always provide width and height to prevent layout shift</li>
          <li>Use <code>priority</code> for above-the-fold images</li>
          <li>Use <code>sizes</code> prop for responsive images</li>
          <li>Import local images for automatic size detection</li>
          <li>Consider <code>placeholder=&quot;blur&quot;</code> for better UX</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
