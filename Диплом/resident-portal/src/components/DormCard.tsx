import Card from './Card';

export default function DormCard() {
  return (
    <Card className="flex-1 flex flex-col gap-6 min-h-[274px]">
      <h3 className="text-base font-semibold text-[var(--color-content-primary)] m-0">
        Общежитие
      </h3>
      <div className="flex flex-col gap-1">
        <p className="text-base leading-6 text-[var(--color-content-primary)] m-0">
          Общежитие №8
        </p>
        <div className="text-sm text-[var(--color-content-secondary)] leading-5">
          <p className="m-0">ул. Комсомольская, д. 32</p>
          <p className="m-0">Нарышкина Дарина Михайловна</p>
        </div>
      </div>
      <p className="text-base leading-6 text-[var(--color-content-primary)] m-0">
        Комната 1303/2
      </p>
      <div className="flex flex-col gap-3 text-sm">
        <div className="flex items-center justify-between leading-5">
          <span className="text-[var(--color-content-secondary)]">Дата заселения</span>
          <span className="text-[var(--color-content-primary)]">10.09.2024</span>
        </div>
        <div className="flex items-center justify-between leading-5">
          <span className="text-[var(--color-content-secondary)]">Срок действия ордера</span>
          <span className="text-[var(--color-content-primary)]">до 31.08.2025</span>
        </div>
      </div>
    </Card>
  );
}
