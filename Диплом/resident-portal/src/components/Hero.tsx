import PersonalInfoCard from './PersonalInfoCard';
import DormCard from './DormCard';
import PaymentWidget from './PaymentWidget';

export default function Hero() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[373px_373px_276px] gap-4 lg:gap-[17px] w-full">
      <PersonalInfoCard />
      <DormCard />
      <PaymentWidget />
    </div>
  );
}
