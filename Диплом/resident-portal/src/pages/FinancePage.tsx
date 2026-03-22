import { ArrowUpRight } from 'lucide-react';
import PaymentWidget from '../components/PaymentWidget';

// Finance table structure from mockup: Период, Назначение, Сумма (руб), Квитанция
// With row year total separators for 2024 and 2025
const FINANCE_DATA = [
  { year: '2024' },
  { period: 'Сентябрь 2024', purpose: 'Проживание', amount: '3 245,00', receipt: true },
  { period: 'Октябрь 2024', purpose: 'Проживание', amount: '3 245,00', receipt: true },
  { period: 'Ноябрь 2024', purpose: 'Проживание', amount: '3 245,00', receipt: true },
  { period: 'Декабрь 2024', purpose: 'Проживание', amount: '3 245,00', receipt: true },
  { year: '2025' },
  { period: 'Январь 2025', purpose: 'Проживание', amount: '1 433,32', receipt: true },
  { period: 'Февраль 2025', purpose: 'Проживание', amount: '—', receipt: false },
];

export default function FinancePage() {
  return (
    <div className="p-6 lg:p-10 max-w-[1200px]">
      <h1 className="text-[22px] font-semibold leading-[30px] text-[var(--color-content-primary)] mb-6 m-0">
        Финансы
      </h1>

      {/* Top row: Payment widget + Deposit widget - from mockup */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 max-w-[568px]">
        <PaymentWidget compact />
        <div className="bg-[var(--color-bg-secondary)] rounded-3xl p-4 flex flex-col gap-6">
          <h3 className="text-base font-semibold text-[var(--color-content-primary)] m-0">
            Внесенный депозит
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="text-[22px] font-semibold leading-[30px] text-[var(--color-content-primary)]">
              5000
            </span>
            <span className="text-base">руб</span>
          </div>
        </div>
      </div>

      {/* Finance table - exact mockup structure */}
      <div className="border border-[var(--color-stroke-primary)] rounded-2xl overflow-hidden overflow-x-auto">
        <div className="grid grid-cols-[minmax(140px,1fr)_minmax(200px,2fr)_minmax(120px,1fr)_minmax(120px,1fr)] min-w-[600px] bg-[var(--color-bg-secondary)] text-sm text-[var(--color-content-secondary)]">
          <div className="px-4 py-3">Период</div>
          <div className="px-4 py-3">Назначение</div>
          <div className="px-4 py-3">Сумма (руб)</div>
          <div className="px-4 py-3">Квитанция</div>
        </div>
        {FINANCE_DATA.map((row) => {
          if ('year' in row) {
            return (
              <div
                key={row.year}
                className="grid grid-cols-[minmax(140px,1fr)_minmax(200px,2fr)_minmax(120px,1fr)_minmax(120px,1fr)] min-w-[600px] items-center bg-gray-50 px-4 py-2 text-sm font-medium text-[var(--color-content-primary)]"
              >
                {row.year}
              </div>
            );
          }
          return (
            <div
              key={row.period}
              className="grid grid-cols-[minmax(140px,1fr)_minmax(200px,2fr)_minmax(120px,1fr)_minmax(120px,1fr)] min-w-[600px] items-center border-t border-[var(--color-stroke-primary)] py-3 px-4 hover:bg-gray-50 transition-colors"
            >
              <div className="text-base text-[var(--color-content-primary)]">
                {row.period}
              </div>
              <div className="text-base text-[var(--color-content-primary)]">
                {row.purpose}
              </div>
              <div
                className={`text-base ${
                  row.amount === '—'
                    ? 'text-[var(--color-content-secondary)]'
                    : 'text-[var(--color-content-primary)] font-medium'
                }`}
              >
                {row.amount}
              </div>
              <div>
                {row.receipt ? (
                  <button
                    type="button"
                    className="flex items-center gap-1 text-[var(--color-content-accent)] hover:underline text-sm"
                  >
                    Скачать
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                ) : (
                  <span className="text-[var(--color-content-secondary)] text-sm">—</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
