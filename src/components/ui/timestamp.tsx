interface TimestampProps {
  label?: string;
  time?: string | Date;
  variant?: 'render' | 'fetch' | 'build';
}

const variantConfig = {
  render: {
    bg: 'bg-purple-100 dark:bg-purple-900/30',
    text: 'text-purple-700 dark:text-purple-300',
    label: 'Rendered at',
  },
  fetch: {
    bg: 'bg-blue-100 dark:bg-blue-900/30',
    text: 'text-blue-700 dark:text-blue-300',
    label: 'Data fetched at',
  },
  build: {
    bg: 'bg-green-100 dark:bg-green-900/30',
    text: 'text-green-700 dark:text-green-300',
    label: 'Built at',
  },
};

export function Timestamp({ label, time, variant = 'render' }: TimestampProps) {
  const config = variantConfig[variant];
  const displayTime = time ? new Date(time).toLocaleString() : new Date().toLocaleString();
  const displayLabel = label || config.label;

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-md ${config.bg}`}>
      <svg className={`w-4 h-4 ${config.text}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span className={`text-sm font-medium ${config.text}`}>
        {displayLabel}: {displayTime}
      </span>
    </div>
  );
}

export function ServerTimestamp({ variant = 'render', label }: { variant?: 'render' | 'fetch' | 'build'; label?: string }) {
  const now = new Date().toISOString();
  return <Timestamp time={now} variant={variant} label={label} />;
}
