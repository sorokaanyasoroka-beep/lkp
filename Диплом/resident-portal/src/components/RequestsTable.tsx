import { ArrowRight, FileText } from 'lucide-react';

const requests = [
  {
    id: '1',
    type: 'Заявка на ремонт',
    date: '20.02.2025',
    comment: 'Готовый документ',
    hasPdf: true,
    pdfName: 'spravka_osipova_ma.pdf',
  },
  {
    id: '2',
    type: 'Заявка на ремонт',
    date: '20.02.2025',
    comment: 'Заявка будет рассмотрена в течение 1-3 рабочих дней',
  },
  {
    id: '3',
    type: 'Заявка на ремонт',
    date: '20.02.2025',
    comment: 'Заявка будет рассмотрена в течение 1-3 рабочих дней',
  },
];

interface RequestsTableProps {
  showTitle?: boolean;
}

export default function RequestsTable({ showTitle = true }: RequestsTableProps) {
  return (
    <section className="w-full">
      {showTitle && (
        <h2 className="text-[22px] font-semibold leading-[30px] text-[var(--color-content-primary)] mb-6 m-0">
          Заявки
        </h2>
      )}
      <div className="border border-[var(--color-stroke-primary)] rounded-2xl overflow-hidden overflow-x-auto">
        <div className="grid grid-cols-[81px_1fr_179px_minmax(200px,1fr)] min-w-[600px] bg-[var(--color-bg-secondary)] text-sm text-[var(--color-content-secondary)]">
          <div className="px-4 py-3 text-center">Статус</div>
          <div className="px-4 py-3">Тип</div>
          <div className="px-4 py-3">Дата отправки</div>
          <div className="px-4 py-3">Комментарий</div>
        </div>
        {requests.map((req) => (
          <div
            key={req.id}
            className="grid grid-cols-[81px_1fr_179px_minmax(200px,1fr)] min-w-[600px] items-center border-t border-[var(--color-stroke-primary)] py-0.5 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center justify-center p-3">
              <ArrowRight className="w-6 h-6 text-[var(--color-content-secondary)]" strokeWidth={1.5} />
            </div>
            <div className="px-4 py-3 text-base text-[var(--color-content-primary)]">
              {req.type}
            </div>
            <div className="px-4 py-3 text-base text-[var(--color-content-primary)]">
              {req.date}
            </div>
            <div className="px-4 py-3 text-base text-[var(--color-content-primary)] flex items-center gap-2">
              {req.hasPdf ? (
                <>
                  <FileText className="w-6 h-6 shrink-0 text-[var(--color-content-secondary)]" strokeWidth={1.5} />
                  <span className="truncate">{req.pdfName}</span>
                </>
              ) : (
                req.comment
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
