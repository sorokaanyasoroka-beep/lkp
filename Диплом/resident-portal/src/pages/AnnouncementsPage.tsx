import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ANNOUNCEMENTS, type AnnouncementCategory } from '../data/announcements';
import AnnouncementCard from '../components/AnnouncementCard';

const CHIPS: { id: AnnouncementCategory; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'dorm', label: 'Общежитие' },
  { id: 'events', label: 'Мероприятия' },
  { id: 'docs', label: 'Документы' },
];

export default function AnnouncementsPage() {
  const navigate = useNavigate();
  const [activeChip, setActiveChip] = useAnnouncementFilter();

  const filteredAnnouncements =
    activeChip === 'all'
      ? ANNOUNCEMENTS
      : ANNOUNCEMENTS.filter((a) => a.category === activeChip);

  return (
    <div className="p-6 lg:p-10 max-w-[1200px]">
      <h1 className="text-[22px] font-semibold leading-[30px] text-[var(--color-content-primary)] mb-6 m-0">
        Объявления
      </h1>

      <div className="flex gap-3 mb-8 flex-wrap">
        {CHIPS.map((chip) => (
          <button
            key={chip.id}
            type="button"
            onClick={() => setActiveChip(chip.id)}
            className={`px-4 py-2 rounded-full text-base transition-colors ${
              activeChip === chip.id
                ? 'bg-[var(--color-bg-accent-subtle)] text-[var(--color-content-accent)] font-medium'
                : 'bg-[var(--color-bg-secondary)] text-[var(--color-content-secondary)] hover:bg-gray-200'
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredAnnouncements.map((item) => (
          <AnnouncementCard
            key={item.id}
            announcement={item}
            onClick={() => navigate(`/announcements/${item.id}`)}
          />
        ))}
      </div>

      {filteredAnnouncements.length === 0 && (
        <p className="text-[var(--color-content-secondary)] text-center py-12">
          Нет объявлений в этой категории
        </p>
      )}
    </div>
  );
}

function useAnnouncementFilter() {
  const [activeChip, setActiveChip] = useState<AnnouncementCategory>('all');
  return [activeChip, setActiveChip] as const;
}
