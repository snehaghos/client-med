import { createFileRoute } from '@tanstack/react-router';
import Cardiology from '@/features/services/components/services/Cardiology';
import Neurology from '@/features/services/components/services/Neurology';
import Surgery from '@/features/services/components/services/Surgery';
import DentalCare from '@/features/services/components/services/DentalCare';
import Ophthalmology from '@/features/services/components/services/Ophthalmology';

const departmentComponents: Record<string, React.FC> = {
  cardiology: Cardiology,
  neurology: Neurology,
  surgery: Surgery,
  'dental-care': DentalCare,
  ophthalmology: Ophthalmology,
};

export const Route = createFileRoute('/services/$department')({
  component: DepartmentRoute,
});

function normalizeKey(key: string) {
  return key.replace(/[^a-z]/gi, '').toLowerCase();
}

function DepartmentRoute() {
  const { department } = Route.useParams();
  const normalized = normalizeKey(department);
  const mapping: Record<string, string> = {
    cardiology: 'cardiology',
    neurology: 'neurology',
    surgery: 'surgery',
    dentalcare: 'dental-care',
    ophthalmology: 'ophthalmology',
  };
  const Comp = departmentComponents[mapping[normalized]];
  if (!Comp) {
    return <div className="max-w-3xl mx-auto py-12 text-center text-2xl">Department not found.</div>;
  }
  return <Comp />;
}