interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`bg-[var(--color-bg-secondary)] rounded-3xl p-4 ${className}`}
    >
      {children}
    </div>
  );
}
