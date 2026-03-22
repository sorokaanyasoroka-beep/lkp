export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-stroke-primary)] py-6 mt-auto">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6">
        <p className="text-sm text-[var(--color-content-secondary)] m-0">
          © {new Date().getFullYear()} Личный кабинет проживающего
        </p>
        <div className="flex gap-6">
          <a
            href="#"
            className="text-sm text-[var(--color-content-accent)] hover:underline"
          >
            Поддержка
          </a>
          <a
            href="#"
            className="text-sm text-[var(--color-content-accent)] hover:underline"
          >
            Правила использования
          </a>
        </div>
      </div>
    </footer>
  );
}
