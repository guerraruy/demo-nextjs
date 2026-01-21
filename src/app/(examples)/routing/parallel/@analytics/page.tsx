import { generateRandomNumber } from '@/lib/mock-data';

export default function AnalyticsSlot() {
  const visitors = generateRandomNumber();
  const pageViews = generateRandomNumber() * 3;
  const bounceRate = (Math.random() * 50 + 20).toFixed(1);

  return (
    <div className="space-y-4">
      <p className="text-sm text-blue-700 dark:text-blue-300">
        This content comes from <code>@analytics/page.tsx</code>
      </p>

      <div className="grid grid-cols-1 gap-3">
        <div className="bg-white dark:bg-gray-900 rounded-md p-3">
          <p className="text-xs text-gray-500 uppercase">Visitors</p>
          <p className="text-2xl font-bold text-blue-600">{visitors.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-md p-3">
          <p className="text-xs text-gray-500 uppercase">Page Views</p>
          <p className="text-2xl font-bold text-blue-600">{pageViews.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-md p-3">
          <p className="text-xs text-gray-500 uppercase">Bounce Rate</p>
          <p className="text-2xl font-bold text-blue-600">{bounceRate}%</p>
        </div>
      </div>
    </div>
  );
}
