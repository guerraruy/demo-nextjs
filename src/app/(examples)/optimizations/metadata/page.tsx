import { Metadata } from 'next';
import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';

export const metadata: Metadata = {
  title: 'Metadata API Demo | Next.js Demo App',
  description: 'Learn how to use the Next.js Metadata API for SEO optimization.',
  keywords: ['Next.js', 'Metadata', 'SEO', 'React'],
  authors: [{ name: 'Demo Author' }],
  openGraph: {
    title: 'Metadata API Demo',
    description: 'Learn how to optimize SEO with Next.js Metadata API',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Metadata API Demo',
    description: 'Learn how to optimize SEO with Next.js Metadata API',
  },
};

export default function MetadataPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Metadata API
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Next.js provides a powerful Metadata API for defining SEO metadata,
          Open Graph tags, and more.
        </p>
      </div>

      <ExplanationCard
        title="View This Page&apos;s Metadata"
        description="Inspect the <head> element to see the metadata:"
        variant="info"
      >
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Right-click → Inspect → Look at the <code>&lt;head&gt;</code> section.
          You&apos;ll see the title, description, and Open Graph tags defined by
          this page&apos;s metadata export.
        </p>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          This Page&apos;s Metadata
        </h3>
        <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-4 overflow-x-auto">
          <pre className="text-sm text-gray-900 dark:text-gray-100">
{`{
  title: "Metadata API Demo | Next.js Demo App",
  description: "Learn how to use the Next.js Metadata API...",
  keywords: ["Next.js", "Metadata", "SEO", "React"],
  authors: [{ name: "Demo Author" }],
  openGraph: {
    title: "Metadata API Demo",
    description: "Learn how to optimize SEO...",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Metadata API Demo",
    description: "Learn how to optimize SEO..."
  }
}`}
          </pre>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Static Metadata
          </h3>
          <CodeBlock
            filename="page.tsx"
            code={`import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Page Title',
  description: 'My page description for SEO',
  keywords: ['keyword1', 'keyword2'],
  openGraph: {
    title: 'OG Title',
    description: 'OG Description',
    images: ['/og-image.jpg'],
  },
};

export default function Page() {
  return <div>Page content</div>;
}`}
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Dynamic Metadata
          </h3>
          <CodeBlock
            filename="[id]/page.tsx"
            code={`import { Metadata } from 'next';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await fetchPost(id);

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { id } = await params;
  const post = await fetchPost(id);
  return <Article post={post} />;
}`}
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Layout Metadata (Template)
          </h3>
          <CodeBlock
            filename="layout.tsx"
            code={`import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: '%s | My Site',  // Child pages fill in %s
    default: 'My Site',        // Used if child has no title
  },
  description: 'Welcome to my site',
};

// Now a child page with title: "About" becomes "About | My Site"`}
          />
        </div>
      </div>

      <ExplanationCard
        title="Common Metadata Fields"
        description="Key metadata options you can configure:"
        variant="info"
      >
        <div className="grid md:grid-cols-2 gap-4 mt-2 text-sm">
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100 mb-2">Basic:</p>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
              <li><code>title</code> - Page title</li>
              <li><code>description</code> - Meta description</li>
              <li><code>keywords</code> - Meta keywords</li>
              <li><code>authors</code> - Page authors</li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100 mb-2">Social:</p>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
              <li><code>openGraph</code> - Facebook/LinkedIn</li>
              <li><code>twitter</code> - Twitter cards</li>
              <li><code>icons</code> - Favicon & app icons</li>
              <li><code>robots</code> - Crawler directives</li>
            </ul>
          </div>
        </div>
      </ExplanationCard>

      <ExplanationCard
        title="File-based Metadata"
        description="Some metadata can be provided via special files:"
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li><code>favicon.ico</code> - Browser favicon</li>
          <li><code>icon.png</code> - App icon</li>
          <li><code>apple-icon.png</code> - Apple touch icon</li>
          <li><code>opengraph-image.png</code> - OG image</li>
          <li><code>twitter-image.png</code> - Twitter card image</li>
          <li><code>sitemap.xml</code> or <code>sitemap.ts</code> - Sitemap</li>
          <li><code>robots.txt</code> or <code>robots.ts</code> - Robots file</li>
        </ul>
      </ExplanationCard>

      <ExplanationCard
        title="Best Practices"
        description="Tips for effective metadata:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Keep titles under 60 characters</li>
          <li>Keep descriptions between 120-160 characters</li>
          <li>Use unique titles and descriptions per page</li>
          <li>Include relevant keywords naturally</li>
          <li>Always provide Open Graph images (1200x630px)</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
