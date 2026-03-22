import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Header from './Header';
import { ANNOUNCEMENTS } from '../data/announcements';
import AnnouncementCard from './AnnouncementCard';

export default function Announcements() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === 'left' ? -300 : 300, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full">
      <Header
        title="Объявления"
        children={
          <div className="flex items-center gap-0">
            <button
              type="button"
              onClick={() => scroll('left')}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Назад"
            >
              <ChevronLeft className="w-7 h-7" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Вперёд"
            >
              <ChevronRight className="w-7 h-7" strokeWidth={1.5} />
            </button>
          </div>
        }
      />
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-2 -mx-1 scrollbar-thin scroll-smooth"
      >
        {ANNOUNCEMENTS.slice(0, 4).map((item) => (
          <div key={item.id} className="shrink-0 w-[276px]">
            <AnnouncementCard
              announcement={item}
              onClick={() => navigate(`/announcements/${item.id}`)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
