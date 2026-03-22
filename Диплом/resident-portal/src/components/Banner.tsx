import { AlertCircle } from 'lucide-react';

interface BannerProps {
  type: 'error' | 'warning' | 'success' | 'info';
  message: string;
  onDismiss?: () => void;
}

const STYLES = {
  error: 'bg-red-50 border-red-200 text-red-800',
  warning: 'bg-amber-50 border-amber-200 text-amber-800',
  success: 'bg-green-50 border-green-200 text-green-800',
  info: 'bg-blue-50 border-blue-200 text-blue-800',
};

export default function Banner({ type, message, onDismiss }: BannerProps) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${STYLES[type]} mb-4`}
      role="alert"
    >
      <AlertCircle className="w-5 h-5 shrink-0" />
      <p className="flex-1 m-0 text-sm font-medium">{message}</p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="p-1 rounded hover:bg-black/10"
          aria-label="Закрыть"
        >
          ×
        </button>
      )}
    </div>
  );
}
