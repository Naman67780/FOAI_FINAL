import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function ErrorBox({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8 px-4 text-center">
      <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
        <AlertTriangle className="w-5 h-5 text-red-500" />
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-outline flex items-center gap-1.5 text-xs">
          <RefreshCw className="w-3.5 h-3.5" />
          Try Again
        </button>
      )}
    </div>
  );
}
