import Link from 'next/link';

const features = [
  {
    title: 'Rendering Strategies',
    description: 'Learn about SSR, SSG, ISR, and CSR with interactive examples.',
    href: '/rendering',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    color: 'blue',
  },
  {
    title: 'Caching',
    description: 'Understand data caching, revalidation, and opting out of cache.',
    href: '/caching',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    color: 'green',
  },
  {
    title: 'Routing',
    description: 'Explore dynamic routes, catch-all segments, and parallel routes.',
    href: '/routing',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    color: 'purple',
  },
  {
    title: 'Data Fetching',
    description: 'Server Components, Server Actions, and streaming patterns.',
    href: '/data-fetching',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    ),
    color: 'orange',
  },
  {
    title: 'UI Patterns',
    description: 'Loading states, error boundaries, and not-found pages.',
    href: '/ui-patterns',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    color: 'red',
  },
  {
    title: 'Optimizations',
    description: 'Image, font, and metadata optimizations for better performance.',
    href: '/optimizations',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: 'yellow',
  },
];

const colorClasses = {
  blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 group-hover:bg-blue-200 dark:group-hover:bg-blue-900/50',
  green: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 group-hover:bg-green-200 dark:group-hover:bg-green-900/50',
  purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 group-hover:bg-purple-200 dark:group-hover:bg-purple-900/50',
  orange: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 group-hover:bg-orange-200 dark:group-hover:bg-orange-900/50',
  red: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 group-hover:bg-red-200 dark:group-hover:bg-red-900/50',
  yellow: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 group-hover:bg-yellow-200 dark:group-hover:bg-yellow-900/50',
};

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Hero Section */}
      <div className="text-center py-12 md:py-20">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          Next.js Demo App
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
          A comprehensive educational application showcasing Next.js 15+ capabilities
          with clear, isolated examples and explanations.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/rendering"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Get Started
          </Link>
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
          >
            Next.js Docs
          </a>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
        {features.map((feature) => (
          <Link
            key={feature.href}
            href={feature.href}
            className="group p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-lg transition-all"
          >
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors ${colorClasses[feature.color as keyof typeof colorClasses]}`}>
              {feature.icon}
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              {feature.title}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {feature.description}
            </p>
          </Link>
        ))}
      </div>

      {/* Tech Stack */}
      <div className="bg-gray-100 dark:bg-gray-900 rounded-xl p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center">
          Built With
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            { name: 'Next.js 15', color: 'bg-black dark:bg-white text-white dark:text-black' },
            { name: 'React 19', color: 'bg-blue-500 text-white' },
            { name: 'TypeScript', color: 'bg-blue-700 text-white' },
            { name: 'Tailwind CSS', color: 'bg-cyan-500 text-white' },
            { name: 'App Router', color: 'bg-purple-600 text-white' },
          ].map((tech) => (
            <span
              key={tech.name}
              className={`px-4 py-2 rounded-full text-sm font-medium ${tech.color}`}
            >
              {tech.name}
            </span>
          ))}
        </div>
      </div>

      {/* Quick Start */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          How to Use This Demo
        </h2>
        <ol className="list-decimal list-inside space-y-3 text-gray-600 dark:text-gray-400">
          <li>
            <strong className="text-gray-900 dark:text-gray-100">Explore the categories</strong> - Click on any feature card above to see examples
          </li>
          <li>
            <strong className="text-gray-900 dark:text-gray-100">Read the explanations</strong> - Each example includes detailed explanations of how it works
          </li>
          <li>
            <strong className="text-gray-900 dark:text-gray-100">Try the live demos</strong> - Interact with the examples to see Next.js features in action
          </li>
          <li>
            <strong className="text-gray-900 dark:text-gray-100">View the code</strong> - Code snippets show exactly how each feature is implemented
          </li>
          <li>
            <strong className="text-gray-900 dark:text-gray-100">Experiment</strong> - Modify the code and see how changes affect behavior
          </li>
        </ol>
      </div>

      {/* Footer */}
      <footer className="text-center py-8 mt-12 border-t border-gray-200 dark:border-gray-800">
        <p className="text-gray-500 dark:text-gray-500">
          Built to demonstrate Next.js features. View the source code to learn more.
        </p>
      </footer>
    </div>
  );
}
