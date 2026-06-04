import { generateCourseMetadata } from '../../lib/seo';
import Home from '../page';

export async function generateMetadata() {
  return generateCourseMetadata('cdec');
}

export default function CloudDevOpsPage() {
  return <Home key="cdec" initialCourse="cdec" />;
}