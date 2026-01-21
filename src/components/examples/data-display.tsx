import type { Post, Product } from '@/types';

interface DataDisplayProps {
  data: Post[] | Product[] | Record<string, unknown>;
  title?: string;
}

export function DataDisplay({ data, title }: DataDisplayProps) {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
      {title && (
        <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
          {title}
        </h4>
      )}
      <pre className="text-sm overflow-x-auto bg-gray-900 text-gray-100 p-4 rounded-md">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

export function PostCard({ post }: { post: Post }) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4">
      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
        {post.title}
      </h4>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
        {post.content}
      </p>
      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500">
        <span>By {post.author}</span>
        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-semibold text-gray-900 dark:text-gray-100">
          {product.name}
        </h4>
        <span className="text-green-600 dark:text-green-400 font-bold">
          ${product.price.toFixed(2)}
        </span>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
        {product.description}
      </p>
      <span className="inline-block text-xs bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded">
        {product.category}
      </span>
    </div>
  );
}
