import Responsive from '@/components/Responsive';
import HuntCaseStudy from '@/components/HuntCaseStudy';
import MobHuntCaseStudy from '@/components/MobHuntCaseStudy';

export const metadata = { title: "Hunt — Case Study" };

export default function Page() {
  return <Responsive desktop={<HuntCaseStudy />} mobile={<MobHuntCaseStudy />} />;
}
