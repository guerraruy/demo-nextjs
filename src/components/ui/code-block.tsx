interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export function CodeBlock({ code, language = 'typescript', filename }: CodeBlockProps) {
  return (
    <div className="rounded-lg overflow-hidden border border-gray-700">
      {filename && (
        <div className="bg-gray-800 px-4 py-2 text-sm text-gray-400 border-b border-gray-700 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          {filename}
        </div>
      )}
      <pre className="m-0 rounded-none">
        <code className={`language-${language}`}>{code.trim()}</code>
      </pre>
    </div>
  );
}
