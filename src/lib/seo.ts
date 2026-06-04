import { Metadata } from 'next';
import { CourseType } from '../app/types';
import { DEFAULT_SITE_CONTENT } from '../app/data/site-content';

export async function generateCourseMetadata(course: CourseType): Promise<Metadata> {
  const { promoText, heroCDECBatchDate, heroXDSAAIBatchDate } = DEFAULT_SITE_CONTENT;
  const batchDate = course === 'cdec' ? heroCDECBatchDate : heroXDSAAIBatchDate;

  if (course === 'cdec') {
    const title = 'Cloud DevOps Engineering Course | CLOUDBLITZ';
    const description = `${promoText} Master Linux scripting, Git workflows, Docker, Kubernetes, Terraform orchestration, & AWS cloud architecture. Next batch: ${batchDate}. Join Cloudblitz for elite live tech cohorts & assured placements.`;
    return {
      title,
      description,
      keywords: [
        'Cloud DevOps Course',
        'DevOps Engineering Training',
        'AWS Certification Training',
        'Kubernetes Certification',
        'Terraform CI/CD Pipeline Course',
        'Azure DevOps Training',
        'Cloud Computing Courses online',
        'IT Placements India',
        'Cloudblitz Admissions',
        'CDEC Course Details',
        'Best DevOps Course in Pune',
        'Best DevOps Course in Nagpur',
      ],
      openGraph: {
        title,
        description,
        url: 'https://cloudblitz.in/cloud-devops',
        type: 'website',
        locale: 'en_US',
        siteName: 'CLOUDBLITZ',
        images: [
          {
            url: 'https://cloudblitz.in/cloudblitz-logo.webp',
            width: 800,
            height: 600,
            alt: 'CLOUDBLITZ',
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: ['https://cloudblitz.in/cloudblitz-logo.webp'],
      },
    };
  }

  const title = 'Data Science & AI Certification Course | CLOUDBLITZ';
  const description = `${promoText} Master advanced SQL CTEs, Pandas analytical wrangling, PyTorch neural models, LLM API scaling, Tableau storytelling, & Generative AI. Next batch: ${batchDate}. Join Cloudblitz's premier cohorts with assured placement support.`;
  return {
    title,
    description,
    keywords: [
      'Data Science and AI Course',
      'Machine Learning Bootcamp',
      'Generative AI Training',
      'Learn Python for Data Science',
      'Learn PyTorch and TensorFlow',
      'Best Data Science Course in Pune',
      'Best Data Science Course in Nagpur',
      'X-DSAAI Program Syllabus',
      'Cloudblitz Admissions',
      'IT Placements India',
    ],
    openGraph: {
      title,
      description,
      url: 'https://cloudblitz.in/data-science',
      type: 'website',
      locale: 'en_US',
      siteName: 'CLOUDBLITZ',
      images: [
        {
          url: 'https://cloudblitz.in/cloudblitz-logo.webp',
          width: 800,
          height: 600,
          alt: 'CLOUDBLITZ',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://cloudblitz.in/cloudblitz-logo.webp'],
    },
  };
}
