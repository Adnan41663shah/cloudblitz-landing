import type { StaticImageData } from 'next/image';
import abhinandanPrasad from '../assets/experts/abhinandan-prasad.png';
import anirbanSen from '../assets/experts/anirban-sen.png';
import anuragDangi from '../assets/experts/anurag-dangi.png';
import rudraSharma from '../assets/experts/rudra-sharma.png';
import vanshikaSingh from '../assets/experts/vanshika-singh.png';

export type ExpertSession = {
  id: string;
  name: string;
  expertise: string;
  image: StaticImageData;
};

export const EXPERT_SESSIONS: ExpertSession[] = [
  {
    id: 'abhinandan-prasad',
    name: 'Dr. Abhinandan S. Prasad',
    expertise: 'Professor at IIT Palakkad | Ph.D | 9 years of experience',
    image: abhinandanPrasad,
  },
  {
    id: 'anirban-sen',
    name: 'Prof. Anirban Sengupta',
    expertise: 'Professor at IIT Indore | 15 years of experience',
    image: anirbanSen,
  },
  {
    id: 'anurag-dangi',
    name: 'Anurag Dangi',
    expertise: 'Senior DevOps Engineer | 5 years of experience  | IIT Patna',
    image: anuragDangi,
  },
  {
    id: 'rudra-sharma',
    name: 'Rudra Sharma',
    expertise: 'IIT Alumnus | Currently at Okta | Ex-JPMorgan | Amazon | 5 years of experience',
    image: rudraSharma,
  },
  {
    id: 'vanshika-singh',
    name: 'Ms. Vanshika Singh',
    expertise: 'Ex-Google | Currently at Microsoft | IIT (BHU) Alumnus | 7 years of experience',
    image: vanshikaSingh,
  },
];
