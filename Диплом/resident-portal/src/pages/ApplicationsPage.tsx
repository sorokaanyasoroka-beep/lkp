import { useState } from 'react';
import RequestsTable from '../components/RequestsTable';
import Modal from '../components/Modal';
import Banner from '../components/Banner';

const REQUEST_TYPES = [
  'Заявка на ремонт',
  'Заявка на справку',
  'Заявка на замену мебели',
  'Прочая заявка',
];

export default function ApplicationsPage() {
  const [requestType, setRequestType] = useState('');
  const [submissionModalOpen, setSubmissionModalOpen] = useState(false);
  const [showDebtError, setShowDebtError] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestType) return;
    setSubmissionModalOpen(true);
  };

  const handleConfirmSubmission = () => {
    if (showDebtError) {
      setSubmissionError('У проживающего есть задолженность');
      setSubmissionModalOpen(false);
      return;
    }
    setSubmissionModalOpen(false);
    setRequestType('');
    setSubmissionError(null);
  };

  return (
    <div className="p-6 lg:p-10 max-w-[1200px]">
      <h1 className="text-[22px] font-semibold leading-[30px] text-[var(--color-content-primary)] mb-6 m-0">
        Заявки
      </h1>

      {submissionError && (
        <Banner
          type="error"
          message={submissionError}
          onDismiss={() => setSubmissionError(null)}
        />
      )}

      {/* Подача заявки form - from mockup */}
      <div className="bg-[var(--color-bg-secondary)] rounded-2xl p-4 mb-6 w-full max-w-[373px]">
        <h3 className="text-base font-semibold text-[var(--color-content-primary)] mb-4 m-0">
          Подача заявки
        </h3>
        <form onSubmit={handleSubmitRequest} className="space-y-4">
          <div>
            <label htmlFor="request-type" className="sr-only">
              Тип заявки
            </label>
            <select
              id="request-type"
              value={requestType}
              onChange={(e) => setRequestType(e.target.value)}
              className="w-full px-4 py-2.5 border border-[var(--color-stroke-primary)] rounded-xl bg-white text-[var(--color-content-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-bg-accent)]"
            >
              <option value="">Выберите тип заявки</option>
              {REQUEST_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-[var(--color-bg-accent)] text-white font-semibold text-base hover:opacity-90 transition-opacity"
          >
            Подать заявку
          </button>
        </form>
      </div>

      <RequestsTable showTitle={false} />

      {/* Request Submission Modal */}
      <Modal
        isOpen={submissionModalOpen}
        onClose={() => setSubmissionModalOpen(false)}
        title="Подтверждение заявки"
      >
        <div className="space-y-4">
          <p className="text-[var(--color-content-primary)]">
            Вы хотите подать заявку: <strong>{requestType}</strong>
          </p>
          <p className="text-sm text-[var(--color-content-secondary)]">
            Заявка будет рассмотрена в течение 1-3 рабочих дней.
          </p>
          <div className="flex gap-2 pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-sm text-[var(--color-content-secondary)]">
              <input
                type="checkbox"
                checked={showDebtError}
                onChange={(e) => setShowDebtError(e.target.checked)}
              />
              Показать ошибку «У проживающего есть задолженность» (демо)
            </label>
          </div>
          <div className="flex gap-3 justify-end pt-4">
            <button
              type="button"
              onClick={() => setSubmissionModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-[var(--color-stroke-primary)] hover:bg-gray-50"
            >
              Отмена
            </button>
            <button
              type="button"
              onClick={handleConfirmSubmission}
              className="px-4 py-2 rounded-xl bg-[var(--color-bg-accent)] text-white hover:opacity-90"
            >
              Подтвердить
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
