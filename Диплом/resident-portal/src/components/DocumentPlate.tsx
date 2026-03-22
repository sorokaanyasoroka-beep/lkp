import { Upload } from 'lucide-react';

interface DocumentPlateProps {
  title: string;
  file?: string;
  date?: string;
  isUploaded: boolean;
  isSelected?: boolean;
  onClick?: () => void;
  onUploadClick?: () => void;
}

export default function DocumentPlate({
  title,
  file,
  date = 'Загружено 21.02.2025',
  isUploaded,
  isSelected = false,
  onClick,
  onUploadClick,
}: DocumentPlateProps) {
  const handleClick = () => {
    if (isUploaded) {
      onClick?.();
    } else {
      onUploadClick?.();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`w-full text-left rounded-2xl px-4 py-3 transition-colors ${
        isSelected
          ? 'bg-[var(--color-bg-accent-subtle)] ring-1 ring-[var(--color-bg-accent)]'
          : 'bg-[var(--color-bg-secondary)] hover:bg-gray-100'
      }`}
    >
      <p className="text-base font-semibold leading-6 text-[var(--color-content-primary)] m-0 mb-3">
        {title}
      </p>
      {isUploaded ? (
        <div className="flex items-center justify-between gap-3 text-sm text-[var(--color-content-secondary)]">
          <span className="truncate">{file}</span>
          <span className="shrink-0">{date}</span>
        </div>
      ) : (
        <div className="flex items-center gap-1 text-[var(--color-content-accent)]">
          <span className="text-sm font-medium">Загрузить</span>
          <Upload className="w-4 h-4 shrink-0" strokeWidth={1.5} />
        </div>
      )}
    </button>
  );
}
