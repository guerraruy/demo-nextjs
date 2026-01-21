export default function ParallelMainPage() {
  return (
    <div className="text-gray-600 dark:text-gray-400">
      <p className="mb-2">
        This is the main page content, rendered as the <code>children</code> prop
        in the layout.
      </p>
      <p>
        The analytics and metrics sections below are rendered from separate
        parallel route slots (<code>@analytics</code> and <code>@metrics</code>).
      </p>
    </div>
  );
}
