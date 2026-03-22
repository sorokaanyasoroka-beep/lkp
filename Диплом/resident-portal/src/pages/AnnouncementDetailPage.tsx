import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { ANNOUNCEMENTS } from '../data/announcements';
import AnnouncementCard from '../components/AnnouncementCard';

const BADGE_COLORS: Record<string, string> = {
  violet: 'bg-[var(--color-badge-violet)]',
  emerald: 'bg-[var(--color-badge-emerald)]',
  rose: 'bg-[var(--color-badge-rose)]',
  sky: 'bg-[var(--color-badge-sky)]',
};

export default function AnnouncementDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const announcement = ANNOUNCEMENTS.find((a) => a.id === id);
  const similarAnnouncements = ANNOUNCEMENTS.filter((a) => a.id !== id).slice(0, 2);

  if (!announcement) {
    return (
      <div className="p-6">
        <button
          type="button"
          onClick={() => navigate('/announcements')}
          className="flex items-center gap-2 text-[var(--color-content-accent)] mb-6"
        >
          <ChevronLeft className="w-6 h-6" />
          Назад
        </button>
        <p>Объявление не найдено</p>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-10 max-w-[1200px]">
      <button
        type="button"
        onClick={() => navigate('/announcements')}
        className="flex items-center gap-2 p-2 -ml-2 rounded-lg hover:bg-gray-100 text-[var(--color-content-primary)] mb-6"
      >
        <ChevronLeft className="w-6 h-6" />
        Назад
      </button>

      <article className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 min-w-0">
          <div className="h-[200px] sm:h-[318px] rounded-2xl overflow-hidden bg-gray-200 mb-8">
            <img
              src={announcement.image}
              alt={announcement.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800';
              }}
            />
          </div>

          <div className="space-y-6">
            <header>
              <h1 className="text-[22px] font-semibold leading-[30px] text-[var(--color-content-primary)] m-0 mb-3">
                {announcement.title}
              </h1>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex gap-2 items-center">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${BADGE_COLORS[announcement.badgeColor] || BADGE_COLORS.emerald}`}
                  >
                    {announcement.badge}
                  </span>
                  {announcement.unread && (
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-sm text-[var(--color-error)]">
                      ! Не ознакомлено
                    </span>
                  )}
                </div>
                <span className="text-sm text-[var(--color-content-secondary)]">
                  {announcement.date}
                </span>
              </div>
            </header>

            <p className="text-base leading-6 text-[var(--color-content-primary)] whitespace-pre-line">
              {announcement.bodyText}
            </p>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="w-5 h-5 rounded border-gray-300 text-[var(--color-bg-accent)] focus:ring-[var(--color-bg-accent)]"
              />
              <span className="text-base text-[var(--color-content-primary)]">
                Ознакомлен
              </span>
            </label>
          </div>
        </div>

        <aside className="w-full lg:w-[276px] shrink-0">
          <h3 className="text-base font-semibold text-[var(--color-content-primary)] mb-4 m-0">
            Похожие объявления
          </h3>
          <div className="flex flex-col gap-4">
            {similarAnnouncements.map((item) => (
              <AnnouncementCard
                key={item.id}
                announcement={item}
                compact
                onClick={() => navigate(`/announcements/${item.id}`)}
              />
            ))}
          </div>
        </aside>
      </article>
    </div>
  );
}
