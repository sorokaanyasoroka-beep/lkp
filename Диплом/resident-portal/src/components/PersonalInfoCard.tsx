import { Pencil } from 'lucide-react';
import Card from './Card';

const infoRows = [
  { label: 'Телефон', value: '+7 (909) 144-32-21' },
  { label: 'Почта', value: 'osipova_maria@gmail.com' },
  { label: 'Номер договора', value: '1023904/32' },
  { label: 'Флюорография', value: 'до 24.12.2025' },
];

export default function PersonalInfoCard() {
  return (
    <Card className="h-[274px] flex flex-col gap-6">
      <h3 className="text-base font-semibold text-[var(--color-content-primary)] m-0">
        Личная информация
      </h3>
      <div className="flex items-start justify-between gap-3">
        <div className="text-base text-[var(--color-content-primary)] leading-6">
          <p className="m-0">Осипова</p>
          <p className="m-0">Мария Александровна</p>
        </div>
        <button
          type="button"
          className="p-2 rounded-full hover:bg-gray-200 transition-colors shrink-0"
          aria-label="Редактировать"
        >
          <Pencil className="w-5 h-5 text-[var(--color-content-secondary)]" strokeWidth={1.5} />
        </button>
      </div>
      <div className="flex flex-col gap-3 text-sm">
        {infoRows.map(({ label, value }) => (
          <div
            key={label}
            className="flex items-center justify-between leading-5"
          >
            <span className="text-[var(--color-content-secondary)]">{label}</span>
            <span className="text-[var(--color-content-primary)]">{value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
