import { FAQItem } from '../types';

export interface SiteContent {
  promoText: string;
  heroCDECBatchDate: string;
  heroCDECSeats: string;
  heroXDSAAIBatchDate: string;
  heroXDSAAISeats: string;
  faqs: FAQItem[];
}

export const DEFAULT_FAQ_ITEMS: FAQItem[] = [
  {
    id: 1,
    question: 'What are the prerequisites for cloud Devops courses?',
    answer:
      'Basic knowledge of IT concepts and familiarity with operating systems is recommended. However, we offer beginner-friendly courses that start from the fundamentals.',
    category: 'general',
  },
  {
    id: 2,
    question: 'Do you provide job placement assistance?',
    answer:
      'Yes, we provide comprehensive job placement assistance including resume building, interview preparation, and connecting you with our corporate partners.',
    category: 'placement',
  },
  {
    id: 3,
    question: 'Are the courses available online?',
    answer:
      'Yes, we offer both online and hybrid learning options. You can choose the format that best suits your schedule and learning preferences.',
    category: 'curriculum',
  },
  {
    id: 4,
    question: 'What certifications will I receive?',
    answer:
      "Upon completion, you'll receive our institute certificate and guidance to prepare for official cloud provider certifications like AWS, Azure, and GCP.",
    category: 'general',
  },
  {
    id: 5,
    question: 'Do you have centers in multiple cities?',
    answer:
      'Yes, we have training centers in Pune (Kothrud, Wakad, Kharadi, Chakan), Nashik, Indore, Nagpur, and Amravati. We also offer online training for students worldwide.',
    category: 'general',
  },
  {
    id: 6,
    question: 'What is the course duration and fee structure?',
    answer:
      'Course duration varies from 90-130 hours depending on the program. Fees range from ₹30,000 to ₹1,20,000 with flexible payment options and EMI available.',
    category: 'pricing',
  },
];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  promoText: '✨ May Special: Get 27% OFF + Free 1-on-1 Mock Interviews!',
  heroCDECBatchDate: 'MAY 28, 2026 | 8:00 PM IST',
  heroCDECSeats: '04 / 20',
  heroXDSAAIBatchDate: 'MAY 28, 2026 | 8:00 PM IST',
  heroXDSAAISeats: '06 / 20',
  faqs: DEFAULT_FAQ_ITEMS,
};
