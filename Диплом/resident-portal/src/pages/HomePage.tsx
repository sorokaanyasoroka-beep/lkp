import Hero from '../components/Hero';
import Announcements from '../components/Announcements';
import RequestsTable from '../components/RequestsTable';

export default function HomePage() {
  return (
    <div className="p-6 lg:p-10 flex flex-col gap-12 max-w-[1200px]">
      <Hero />
      <Announcements />
      <RequestsTable />
    </div>
  );
}
