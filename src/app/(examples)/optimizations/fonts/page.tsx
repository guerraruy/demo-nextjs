import { Inter, Roboto_Mono, Playfair_Display } from 'next/font/google';
import { ExplanationCard } from '@/components/ui/explanation-card';
import { CodeBlock } from '@/components/ui/code-block';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto-mono',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

export default function FontsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Font Optimization
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          The <code>next/font</code> module automatically optimizes fonts and removes
          external network requests for improved privacy and performance.
        </p>
      </div>

      <ExplanationCard
        title="next/font Features"
        description="Automatic optimizations include:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li><strong>Zero Layout Shift:</strong> Fonts are loaded with <code>size-adjust</code></li>
          <li><strong>Self-Hosted:</strong> Font files are hosted with your site</li>
          <li><strong>No External Requests:</strong> Improves privacy and performance</li>
          <li><strong>Automatic Subsetting:</strong> Only includes characters you use</li>
        </ul>
      </ExplanationCard>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Live Demonstration
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          These fonts are loaded using next/font. Inspect the Network tab - no
          requests to Google Fonts!
        </p>

        <div className="space-y-6">
          <div className={`${inter.className} bg-gray-100 dark:bg-gray-800 rounded-md p-4`}>
            <p className="text-xs text-gray-500 uppercase mb-2">Inter (Sans-serif)</p>
            <p className="text-2xl text-gray-900 dark:text-gray-100">
              The quick brown fox jumps over the lazy dog.
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              abcdefghijklmnopqrstuvwxyz 0123456789
            </p>
          </div>

          <div className={`${robotoMono.className} bg-gray-100 dark:bg-gray-800 rounded-md p-4`}>
            <p className="text-xs text-gray-500 uppercase mb-2">Roboto Mono (Monospace)</p>
            <p className="text-2xl text-gray-900 dark:text-gray-100">
              The quick brown fox jumps over the lazy dog.
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              {`const greeting = "Hello, World!";`}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {`function add(a, b) { return a + b; }`}
            </p>
          </div>

          <div className={`${playfair.className} bg-gray-100 dark:bg-gray-800 rounded-md p-4`}>
            <p className="text-xs text-gray-500 uppercase mb-2">Playfair Display (Serif)</p>
            <p className="text-2xl text-gray-900 dark:text-gray-100">
              The quick brown fox jumps over the lazy dog.
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              abcdefghijklmnopqrstuvwxyz 0123456789
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Google Fonts Usage
          </h3>
          <CodeBlock
            filename="app/layout.tsx"
            code={`import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}`}
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Using CSS Variables
          </h3>
          <CodeBlock
            filename="app/layout.tsx"
            code={`import { Inter, Roboto_Mono } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-roboto-mono',
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={\`\${inter.variable} \${robotoMono.variable}\`}>
      <body>{children}</body>
    </html>
  );
}

// In your CSS:
// .text { font-family: var(--font-inter); }
// code { font-family: var(--font-roboto-mono); }`}
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Local Fonts
          </h3>
          <CodeBlock
            filename="app/layout.tsx"
            code={`import localFont from 'next/font/local';

const myFont = localFont({
  src: './my-font.woff2',
  display: 'swap',
});

// Or with multiple weights
const myFont = localFont({
  src: [
    { path: './font-regular.woff2', weight: '400' },
    { path: './font-bold.woff2', weight: '700' },
  ],
});`}
          />
        </div>
      </div>

      <ExplanationCard
        title="Font Display Options"
        description="Control how fonts load with the display option:"
        variant="info"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li><code>swap</code> - Show fallback immediately, swap when ready (recommended)</li>
          <li><code>block</code> - Brief invisible text, then custom font</li>
          <li><code>fallback</code> - Very brief invisible, fallback if slow</li>
          <li><code>optional</code> - Only use if immediately available</li>
        </ul>
      </ExplanationCard>

      <ExplanationCard
        title="Best Practices"
        description="Tips for optimal font usage:"
        variant="success"
      >
        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Always specify <code>subsets</code> to reduce file size</li>
          <li>Use <code>display: &apos;swap&apos;</code> for better UX</li>
          <li>Limit the number of font families (2-3 max)</li>
          <li>Only load the weights you actually use</li>
          <li>Consider using variable fonts for flexibility</li>
        </ul>
      </ExplanationCard>
    </div>
  );
}
