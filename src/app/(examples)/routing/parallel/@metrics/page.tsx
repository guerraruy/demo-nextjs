import { generateRandomNumber } from '@/lib/mock-data';

export default function MetricsSlot() {
  const cpu = (Math.random() * 60 + 20).toFixed(1);
  const memory = (Math.random() * 40 + 30).toFixed(1);
  const latency = generateRandomNumber() % 200 + 50;

  return (
    <div className="space-y-4">
      <p className="text-sm text-green-700 dark:text-green-300">
        This content comes from <code>@metrics/page.tsx</code>
      </p>

      <div className="grid grid-cols-1 gap-3">
        <div className="bg-white dark:bg-gray-900 rounded-md p-3">
          <p className="text-xs text-gray-500 uppercase">CPU Usage</p>
          <p className="text-2xl font-bold text-green-600">{cpu}%</p>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-md p-3">
          <p className="text-xs text-gray-500 uppercase">Memory</p>
          <p className="text-2xl font-bold text-green-600">{memory}%</p>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-md p-3">
          <p className="text-xs text-gray-500 uppercase">Latency</p>
          <p className="text-2xl font-bold text-green-600">{latency}ms</p>
        </div>
      </div>
    </div>
  );
}
