'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const navItems = [
  {
    label: 'Rendering',
    href: '/rendering',
    children: [
      { label: 'SSR', href: '/rendering/ssr' },
      { label: 'SSG', href: '/rendering/ssg' },
      { label: 'ISR', href: '/rendering/isr' },
      { label: 'CSR', href: '/rendering/csr' },
    ],
  },
  {
    label: 'Caching',
    href: '/caching',
    children: [
      { label: 'Data Cache', href: '/caching/data-cache' },
      { label: 'Revalidate', href: '/caching/revalidate' },
      { label: 'No Store', href: '/caching/no-store' },
    ],
  },
  {
    label: 'Routing',
    href: '/routing',
    children: [
      { label: 'Dynamic Routes', href: '/routing/dynamic/example-slug' },
      { label: 'Catch-All', href: '/routing/catch-all/one/two/three' },
      { label: 'Parallel Routes', href: '/routing/parallel' },
    ],
  },
  {
    label: 'Data Fetching',
    href: '/data-fetching',
    children: [
      { label: 'Server Component', href: '/data-fetching/server-component' },
      { label: 'Server Actions', href: '/data-fetching/server-actions' },
      { label: 'Streaming', href: '/data-fetching/streaming' },
    ],
  },
  {
    label: 'UI Patterns',
    href: '/ui-patterns',
    children: [
      { label: 'Loading', href: '/ui-patterns/loading' },
      { label: 'Error', href: '/ui-patterns/error' },
      { label: 'Not Found', href: '/ui-patterns/not-found' },
    ],
  },
  {
    label: 'Optimizations',
    href: '/optimizations',
    children: [
      { label: 'Images', href: '/optimizations/images' },
      { label: 'Fonts', href: '/optimizations/fonts' },
      { label: 'Metadata', href: '/optimizations/metadata' },
    ],
  },
];

export function Nav() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="text-xl font-bold text-blue-600 dark:text-blue-400"
          >
            Next.js Demo
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.href)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    pathname.startsWith(item.href)
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                      : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                  }`}
                >
                  {item.label}
                </Link>

                {item.children && openDropdown === item.href && (
                  <div className="absolute left-0 mt-0 w-48 bg-white dark:bg-gray-900 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 py-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`block px-4 py-2 text-sm transition-colors ${
                          pathname === child.href
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'
                            : 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800'
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <MobileMenu pathname={pathname} />
          </div>
        </div>
      </div>
    </nav>
  );
}

function MobileMenu({ pathname }: { pathname: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-16 left-0 right-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-lg">
          <div className="px-4 py-2 space-y-1">
            {navItems.map((item) => (
              <div key={item.href}>
                <button
                  onClick={() => setExpandedItem(expandedItem === item.href ? null : item.href)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium ${
                    pathname.startsWith(item.href)
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                      : 'text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {item.label}
                  <svg
                    className={`h-4 w-4 transition-transform ${expandedItem === item.href ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {expandedItem === item.href && item.children && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setIsOpen(false)}
                        className={`block px-3 py-2 rounded-md text-sm ${
                          pathname === child.href
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'
                            : 'text-gray-600 dark:text-gray-400'
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
