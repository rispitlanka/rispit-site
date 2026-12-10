import Responsive from '@/components/Responsive';
import SeatSnapsCaseStudy from '@/components/SeatSnapsCaseStudy';
import MobSeatSnapsCaseStudy from '@/components/MobSeatSnapsCaseStudy';

export const metadata = { title: "SeatSnaps — Case Study" };

export default function Page() {
  return <Responsive desktop={<SeatSnapsCaseStudy />} mobile={<MobSeatSnapsCaseStudy />} />;
}
