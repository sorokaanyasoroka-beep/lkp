import { ANNOUNCEMENT_IMAGES, ANNOUNCEMENT_IMAGES_FALLBACK } from '../assets/announcementImages';

export type AnnouncementCategory = 'dorm' | 'events' | 'docs' | 'all';

export interface Announcement {
  id: string;
  category: AnnouncementCategory;
  image: string;
  badge: string;
  badgeColor: string;
  title: string;
  description: string;
  date: string;
  bodyText: string;
  unread: boolean;
}

const IMAGES = [...ANNOUNCEMENT_IMAGES, ...ANNOUNCEMENT_IMAGES_FALLBACK];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: '1',
    category: 'events',
    image: IMAGES[0],
    badge: 'Праздник',
    badgeColor: 'violet',
    title: 'Поздравляем мужчин с 23 февраля!',
    description: 'Краткое описание праздничного мероприятия',
    date: '5 минут назад',
    bodyText: 'Lorem ipsum dolor sit amet consectetur. Aliquet ut accumsan nulla nec suscipit etiam quis semper in. Donec eget dis volutpat ligula pellentesque. Amet lectus sapien fringilla duis massa volutpat. Malesuada amet viverra purus morbi egestas ipsum id feugiat. Mattis aliquet suspendisse sed sed mauris habitasse sit molestie enim.',
    unread: true,
  },
  {
    id: '2',
    category: 'dorm',
    image: IMAGES[1],
    badge: 'Общежитие',
    badgeColor: 'emerald',
    title: 'Набор в комиссию ССК',
    description: 'Длинный текст очень очень очень длинный текст какой то',
    date: 'Вчера',
    bodyText: 'Lorem ipsum dolor sit amet consectetur. Aliquet ut accumsan nulla nec suscipit etiam quis semper in. Donec eget dis volutpat ligula pellentesque. Amet lectus sapien fringilla duis massa volutpat. Malesuada amet viverra purus morbi egestas ipsum id feugiat.',
    unread: true,
  },
  {
    id: '3',
    category: 'events',
    image: IMAGES[2],
    badge: 'Мероприятие',
    badgeColor: 'rose',
    title: 'Масленица в УрФУ 2026',
    description: 'Праздничное мероприятие на территории кампуса',
    date: '11 ноября 2025',
    bodyText: 'Lorem ipsum dolor sit amet consectetur. Aliquet ut accumsan nulla nec suscipit etiam quis semper in. Donec eget dis volutpat ligula pellentesque.',
    unread: false,
  },
  {
    id: '4',
    category: 'docs',
    image: IMAGES[3],
    badge: 'Информация',
    badgeColor: 'sky',
    title: 'Списки старост этажей',
    description: 'Актуальная информация по старостам',
    date: '11 ноября 2025',
    bodyText: 'Lorem ipsum dolor sit amet consectetur. Aliquet ut accumsan nulla nec suscipit etiam quis semper in. Donec eget dis volutpat ligula pellentesque. Amet lectus sapien fringilla duis massa volutpat.',
    unread: true,
  },
  {
    id: '5',
    category: 'dorm',
    image: IMAGES[0],
    badge: 'Общежитие',
    badgeColor: 'emerald',
    title: 'Обновление правил внутреннего распорядка',
    description: 'Длинный текст очень очень очень длинный текст какой то',
    date: '10 ноября 2025',
    bodyText: 'Lorem ipsum dolor sit amet consectetur. Aliquet ut accumsan nulla nec suscipit etiam quis semper in.',
    unread: false,
  },
  {
    id: '6',
    category: 'events',
    image: IMAGES[1],
    badge: 'Мероприятие',
    badgeColor: 'rose',
    title: 'Набор в комиссию ССК',
    description: 'Длинный текст очень очень очень длинный текст какой то',
    date: '11 ноября 2025',
    bodyText: 'Lorem ipsum dolor sit amet consectetur. Aliquet ut accumsan nulla nec suscipit etiam quis semper in. Donec eget dis volutpat ligula pellentesque.',
    unread: false,
  },
  {
    id: '7',
    category: 'docs',
    image: IMAGES[2],
    badge: 'Документы',
    badgeColor: 'sky',
    title: 'Набор в комиссию ССК',
    description: 'Длинный текст очень очень очень длинный текст какой то',
    date: '11 ноября 2025',
    bodyText: 'Lorem ipsum dolor sit amet consectetur. Aliquet ut accumsan nulla nec suscipit etiam quis semper in.',
    unread: false,
  },
  {
    id: '8',
    category: 'dorm',
    image: IMAGES[3],
    badge: 'Общежитие',
    badgeColor: 'emerald',
    title: 'Набор в комиссию ССК',
    description: 'Длинный текст очень очень очень длинный текст какой то',
    date: '11 ноября 2025',
    bodyText: 'Lorem ipsum dolor sit amet consectetur. Aliquet ut accumsan nulla nec suscipit etiam quis semper in. Donec eget dis volutpat ligula pellentesque.',
    unread: false,
  },
];
