import type { Announcement } from '../data/announcements';

const BADGE_COLORS: Record<string, string> = {
  violet: 'bg-[var(--color-badge-violet)]',
  emerald: 'bg-[var(--color-badge-emerald)]',
  rose: 'bg-[var(--color-badge-rose)]',
  sky: 'bg-[var(--color-badge-sky)]',
};

interface AnnouncementCardProps {
  announcement: Announcement;
  compact?: boolean;
  onClick?: () => void;
}

export default function AnnouncementCard({ announcement, compact, onClick }: AnnouncementCardProps) {
  return (
    <article
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
      className={`flex flex-col gap-2 group cursor-pointer ${compact ? 'flex-row' : ''}`}
    >
      <div
        className={`rounded-2xl overflow-hidden bg-gray-200 ${
          compact ? 'w-20 h-20 shrink-0' : 'h-[180px]'
        }`}
      >
        <img
          src={announcement.image}
          alt={announcement.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400';
          }}
        />
      </div>
      <div className={`flex flex-col gap-2 ${compact ? 'flex-1 min-w-0' : ''}`}>
        <div className="flex gap-2 items-center flex-wrap">
          <span
            className={`px-3 py-1 rounded-full text-sm text-[var(--color-content-primary)] ${
              BADGE_COLORS[announcement.badgeColor] || BADGE_COLORS.emerald
            }`}
          >
            {announcement.badge}
          </span>
          {!compact && announcement.unread && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-sm text-[var(--color-error)]">
              <span className="text-xs font-bold">!</span> Не ознакомлено
            </span>
          )}
        </div>
        <h4 className="text-base font-semibold leading-6 text-[var(--color-content-primary)] m-0 line-clamp-2">
          {announcement.title}
        </h4>
        {!compact && (
          <p className="text-sm text-[var(--color-content-secondary)] m-0 line-clamp-2">
            {announcement.description}
          </p>
        )}
        <p className="text-sm text-[var(--color-content-secondary)] m-0">
          {announcement.date}
        </p>
      </div>
    </article>
  );
}
