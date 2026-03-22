interface HeaderProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export default function Header({ title, subtitle, children }: HeaderProps) {
  return (
    <header className="flex items-start justify-between w-full mb-6">
      <div>
        <h1 className="text-[22px] font-semibold leading-[30px] text-[var(--color-content-primary)] m-0">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-[var(--color-content-secondary)] mt-2 m-0">
            {subtitle}
          </p>
        )}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </header>
  );
}
