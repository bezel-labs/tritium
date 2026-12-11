import { Landing } from '@/components/landing/landing';
import { COMPONENTS } from '@/lib/nav';

export default function HomePage() {
  return <Landing componentCount={COMPONENTS.length} />;
}
