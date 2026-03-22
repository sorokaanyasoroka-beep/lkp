import { useState } from 'react';
import { Trash2, Download, ExternalLink } from 'lucide-react';
import Header from '../components/Header';
import DocumentPlate from '../components/DocumentPlate';
import Modal from '../components/Modal';
import Banner from '../components/Banner';

const INITIAL_DOCUMENTS = [
  {
    id: '1',
    title: 'Прививочный сертификат',
    file: 'spravka_medosmotr.pdf',
    date: 'Загружено 21.02.2025',
    isUploaded: true,
    image: 'https://www.figma.com/api/mcp/asset/a450e981-6dfc-4bb7-9576-cd203a0a09ca',
  },
  {
    id: '2',
    title: 'Справка о прохождении медосмотра',
    file: 'spravka_medosmotr.pdf',
    date: 'Загружено 21.02.2025',
    isUploaded: true,
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600',
  },
  {
    id: '3',
    title: 'Справка о прохождении медосмотра',
    isUploaded: false,
  },
  {
    id: '4',
    title: 'Справка о прохождении медосмотра',
    isUploaded: false,
  },
  {
    id: '5',
    title: 'Справка о прохождении медосмотра',
    isUploaded: false,
  },
];

const DOCUMENT_PREVIEW_FALLBACK = 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600';

export default function DocumentsPage() {
  const [documents, setDocuments] = useState(INITIAL_DOCUMENTS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const selectedDoc = documents.find((d) => d.id === selectedId);

  const handleDelete = () => {
    if (selectedId) {
      setDocuments((prev) => prev.filter((d) => d.id !== selectedId));
      setSelectedId(null);
      setDeleteModalOpen(false);
    }
  };

  const handleUploadError = () => {
    setErrorMessage('Ошибка загрузки. Попробуйте ещё раз.');
  };

  return (
    <div className="p-6 lg:p-10 max-w-[1200px]">
      <Header
        title="Документы"
        subtitle={`Загружено ${documents.filter((d) => d.isUploaded).length} документов из 14`}
      />

      {errorMessage && (
        <Banner
          type="error"
          message={errorMessage}
          onDismiss={() => setErrorMessage(null)}
        />
      )}

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Document list */}
        <div className="flex flex-col gap-4 w-full lg:w-[373px] shrink-0">
          {documents.map((doc) => (
            <DocumentPlate
              key={doc.id}
              title={doc.title}
              file={doc.file}
              date={doc.date}
              isUploaded={doc.isUploaded}
              isSelected={selectedId === doc.id}
              onClick={() => doc.isUploaded && setSelectedId(doc.id)}
              onUploadClick={!doc.isUploaded ? handleUploadError : undefined}
            />
          ))}
        </div>

        {/* Preview area with action buttons */}
        <div className="flex-1 min-h-[400px] lg:min-h-[626px] bg-[var(--color-bg-secondary)] rounded-2xl overflow-hidden flex flex-col">
          {selectedDoc?.isUploaded ? (
            <>
              <div className="flex-1 p-6 flex flex-col items-center overflow-auto">
                <img
                  src={(selectedDoc as { image?: string }).image || DOCUMENT_PREVIEW_FALLBACK}
                  alt="Предпросмотр документа"
                  className="max-w-full max-h-[450px] object-contain rounded-lg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = DOCUMENT_PREVIEW_FALLBACK;
                  }}
                />
                <p className="mt-4 text-sm text-[var(--color-content-secondary)]">
                  {selectedDoc.title} — {selectedDoc.file}
                </p>
              </div>
              <div className="flex gap-2 p-4 border-t border-[var(--color-stroke-primary)]">
                <button
                  type="button"
                  className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
                  aria-label="Скачать"
                >
                  <Download className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
                  aria-label="Открыть в новой вкладке"
                >
                  <ExternalLink className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteModalOpen(true)}
                  className="p-2 rounded-lg hover:bg-red-100 text-red-600 transition-colors ml-auto"
                  aria-label="Удалить"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-6">
              <p className="text-[22px] font-semibold leading-[30px] text-[var(--color-content-secondary)] m-0">
                Предпросмотр
              </p>
              <p className="text-sm text-[var(--color-content-secondary)] m-0 mt-2 max-w-[272px] text-center">
                Выберите документ, чтобы увидеть его здесь
              </p>
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Удалить документ?"
      >
        <p className="text-[var(--color-content-secondary)] mb-6">
          Вы уверены, что хотите удалить этот документ? Это действие нельзя отменить.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            type="button"
            onClick={() => setDeleteModalOpen(false)}
            className="px-4 py-2 rounded-xl border border-[var(--color-stroke-primary)] hover:bg-gray-50"
          >
            Отмена
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="px-4 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700"
          >
            Удалить
          </button>
        </div>
      </Modal>
    </div>
  );
}
