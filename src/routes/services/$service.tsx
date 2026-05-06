import { createFileRoute } from '@tanstack/react-router';

import ServiceDepartment from '@/features/services/components/services/ServiceDepartment';
import servicesData from '@/data/services-data.json';


export const Route = createFileRoute('/services/$service')({
  component: ServiceRoute,
});


function normalizeKey(key: string) {
  return key.replace(/[^a-z]/gi, '').toLowerCase();
}

function ServiceRoute() {
  const { service } = Route.useParams();
  const serviceSlug = service;
  const normalized = normalizeKey(serviceSlug);
  const data = servicesData.find(
    (item) => normalizeKey(item.department) === normalized
  );
  if (!data) {
    return (
      <div className="max-w-3xl mx-auto py-12 text-center text-2xl">
        Service not found.
      </div>
    );
  }
  return <ServiceDepartment department={data.department} />;
}