import { generateCourseMetadata } from '../../lib/seo';
import Home from '../page';

export async function generateMetadata() {
  return generateCourseMetadata('X-DSAAI');
}

export default function DataSciencePage() {
  return <Home key="X-DSAAI" initialCourse="X-DSAAI" />;
}
