import { ArrowUpRight } from 'lucide-react';
import Card from './Card';

interface PaymentWidgetProps {
  compact?: boolean;
}

export default function PaymentWidget({ compact }: PaymentWidgetProps) {
  return (
    <div className="flex flex-col gap-4">
      <Card className="w-[276px] flex flex-col gap-6 py-4">
        <h3 className="text-base font-semibold text-[var(--color-content-primary)] m-0">
          К оплате
        </h3>
        <div className="flex flex-col gap-1">
          <div className="flex items-baseline gap-2">
            <span className="text-[22px] font-semibold leading-[30px] text-[var(--color-content-primary)]">
              1433,32
            </span>
            <span className="text-base font-semibold">руб</span>
          </div>
          <p className="text-sm text-[var(--color-content-secondary)] m-0">
            Необходимо оплатить до 23.01.2025
          </p>
        </div>
        <button
          type="button"
          className="w-full py-2.5 px-4 rounded-xl bg-[var(--color-bg-accent)] text-white font-semibold text-base hover:opacity-90 transition-opacity"
        >
          Оплатить
        </button>
      </Card>
      {!compact && (
        <button
          type="button"
          className="w-[276px] flex items-center justify-between px-4 py-2 rounded-3xl bg-[var(--color-bg-secondary)] text-[var(--color-content-primary)] hover:bg-gray-100 transition-colors"
        >
          <span className="text-base">История начислений</span>
          <ArrowUpRight className="w-5 h-5 shrink-0" strokeWidth={1.5} />
        </button>
      )}
    </div>
  );
}
