'use client';

import React from 'react';
import Image from 'next/image';
import { CourseType } from '../types';
import azureIcon from '../assets/azure-icon-svgrepo-com.svg';
import { FaAws } from 'react-icons/fa';
import { IoLogoTableau } from 'react-icons/io5';
import {
  SiDocker,
  SiKubernetes,
  SiTerraform,
  SiJenkins,
  SiAnsible,
  SiGit,
  SiGithub,
  SiPrometheus,
  SiGrafana,
  SiPython,
  SiPostgresql,
  SiR,
  SiScikitlearn,
  SiPytorch,
  SiTensorflow,
  SiOpenai,
  SiGooglecloud,
} from 'react-icons/si';

interface Tool {
  name: string;
}

interface ShowcaseProps {
  activeCourse: CourseType;
  openModal: (course: CourseType, purpose?: 'syllabus' | 'consultation' | 'quick') => void;
}

const devopsTools: Tool[] = [
  { name: 'Amazon Web Services (AWS)' },
  { name: 'Microsoft Azure' },
  { name: 'Docker' },
  { name: 'Kubernetes' },
  { name: 'Terraform' },
  { name: 'Jenkins' },
  { name: 'Ansible' },
  { name: 'Git' },
  { name: 'GitHub' },
  { name: 'Prometheus' },
  { name: 'Grafana' },
];

const dataScienceTools: Tool[] = [
  { name: 'Python Programming' },
  { name: 'SQL (Structured Query Language)' },
  { name: 'R-Programming' },
  { name: 'Scikit-Learn' },
  { name: 'PyTorch' },
  { name: 'TensorFlow' },
  { name: 'Generative AI & LLMs' },
  { name: 'Tableau' },
  { name: 'Power BI' },
  { name: 'Amazon Web Services (AWS)' },
  { name: 'Google Cloud' },
];

type ToolMeta = {
  label: string;
  color: string;
};

const getToolMeta = (name: string): ToolMeta => {
  const normName = name.toLowerCase().trim();

  if (normName === 'github') return { label: 'GitHub', color: '#181717' };
  if (normName === 'git') return { label: 'Git', color: '#F05032' };
  if (normName === 'prometheus') return { label: 'Prometheus', color: '#E6522C' };
  if (normName === 'grafana') return { label: 'Grafana', color: '#F47A20' };
  if (normName.includes('amazon web services') || normName === 'aws') {
    return { label: 'AWS', color: '#FF9900' };
  }
  if (normName.includes('google cloud')) return { label: 'Google Cloud', color: '#4285F4' };
  if (normName.includes('microsoft azure') || normName === 'azure') {
    return { label: 'Azure', color: '#0089D6' };
  }
  if (normName.includes('docker')) return { label: 'Docker', color: '#2496ED' };
  if (normName.includes('kubernetes')) return { label: 'Kubernetes', color: '#326CE5' };
  if (normName.includes('terraform')) return { label: 'Terraform', color: '#844FBA' };
  if (normName.includes('jenkins')) return { label: 'Jenkins', color: '#D24939' };
  if (normName.includes('ansible')) return { label: 'Ansible', color: '#EE0000' };
  if (normName.includes('python')) return { label: 'Python', color: '#3776AB' };
  if (normName.includes('sql') || normName.includes('structured query')) {
    return { label: 'SQL', color: '#4169E1' };
  }
  if (normName.includes('r-programming') || normName.includes('r-studio')) {
    return { label: 'R', color: '#276DC3' };
  }
  if (normName.includes('scikit')) return { label: 'Scikit-Learn', color: '#F7931E' };
  if (normName.includes('pytorch')) return { label: 'PyTorch', color: '#EE4C2C' };
  if (normName.includes('tensorflow')) return { label: 'TensorFlow', color: '#FF6F00' };
  if (normName.includes('generative') || normName.includes('llm')) {
    return { label: 'Gen AI & LLMs', color: '#10A37F' };
  }
  if (normName.includes('tableau')) return { label: 'Tableau', color: '#E97627' };
  if (normName.includes('power bi')) return { label: 'Power BI', color: '#F2C811' };

  return { label: name, color: '#64748b' };
};

/** Readable text on brand-colored hover pills */
const getPillTextColor = (brandColor: string): string => {
  const hex = brandColor.toUpperCase();
  if (hex === '#F2C811' || hex === '#F7931E') return '#0f172a';
  return '#ffffff';
};

const getTechIcon = (name: string, className: string = 'h-6 w-6') => {
  const normName = name.toLowerCase().trim();
  const { color } = getToolMeta(name);

  if (normName === 'github') {
    return <SiGithub style={{ color }} className={className} />;
  }

  if (normName === 'git') {
    return <SiGit style={{ color }} className={className} />;
  }

  if (normName === 'prometheus') {
    return <SiPrometheus style={{ color }} className={className} />;
  }

  if (normName === 'grafana') {
    return <SiGrafana style={{ color }} className={className} />;
  }

  if (normName.includes('amazon web services') || normName === 'aws') {
    return <FaAws style={{ color }} className={className} />;
  }

  if (normName.includes('google cloud')) {
    return <SiGooglecloud style={{ color }} className={className} />;
  }

  if (normName.includes('microsoft azure') || normName === 'azure') {
    return (
      <Image
        src={azureIcon}
        alt=""
        width={48}
        height={48}
        className={`${className} object-contain`}
        aria-hidden
      />
    );
  }

  if (normName.includes('docker')) {
    return <SiDocker style={{ color }} className={className} />;
  }

  if (normName.includes('kubernetes')) {
    return <SiKubernetes style={{ color }} className={className} />;
  }

  if (normName.includes('terraform')) {
    return <SiTerraform style={{ color }} className={className} />;
  }

  if (normName.includes('jenkins')) {
    return <SiJenkins style={{ color }} className={className} />;
  }

  if (normName.includes('ansible')) {
    return <SiAnsible style={{ color }} className={className} />;
  }

  if (normName.includes('python')) {
    return <SiPython style={{ color }} className={className} />;
  }

  if (normName.includes('sql') || normName.includes('structured query')) {
    return <SiPostgresql style={{ color }} className={className} />;
  }

  if (normName.includes('r-programming') || normName.includes('r-studio')) {
    return <SiR style={{ color }} className={className} />;
  }

  if (normName.includes('scikit')) {
    return <SiScikitlearn style={{ color }} className={className} />;
  }

  if (normName.includes('pytorch')) {
    return <SiPytorch style={{ color }} className={className} />;
  }

  if (normName.includes('tensorflow')) {
    return <SiTensorflow style={{ color }} className={className} />;
  }

  if (normName.includes('generative') || normName.includes('llm')) {
    return <SiOpenai style={{ color }} className={className} />;
  }

  if (normName.includes('tableau')) {
    return <IoLogoTableau style={{ color }} className={className} />;
  }

  if (normName.includes('power bi')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <rect x="3" y="13" width="4.5" height="7" rx="0.75" fill="#F2C811" />
        <rect x="9.75" y="8" width="4.5" height="12" rx="0.75" fill="#F2B211" />
        <rect x="16.5" y="3" width="4.5" height="17" rx="0.75" fill="#E29611" />
      </svg>
    );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
};

export default function TechShowcase({ activeCourse, openModal }: ShowcaseProps) {
  const isDevops = activeCourse === 'cdec';
  const tools = isDevops ? devopsTools : dataScienceTools;

  return (
    <section
      id="tools-showcase"
      className="section-container py-20 border-t border-border-light relative overflow-x-clip"
    >
      <div className="absolute top-10 right-0 w-72 h-72 bg-coral/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-72 h-72 bg-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="text-[10px] font-extrabold uppercase text-coral tracking-normal bg-coral/10 px-3.5 py-1.5 rounded-full">
          Hands-on Toolkit
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-text-dark tracking-normal">
          Technologies & Tools <span className="text-gradient">You Will Master</span>
        </h2>
      </div>

      <div
        className={`mx-auto mb-16 grid grid-cols-3 gap-4 gap-y-6 pt-4 sm:gap-5 md:gap-6 md:pt-5 ${
          tools.length > 8
            ? 'sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 max-w-5xl'
            : 'md:grid-cols-4 lg:grid-cols-6 max-w-4xl md:max-w-none'
        }`}
      >
        {tools.map((tool) => {
          const meta = getToolMeta(tool.name);
          const pillTextColor = getPillTextColor(meta.color);

          return (
            <div
              key={tool.name}
              className="flex min-h-[128px] items-center justify-center overflow-visible pt-2 sm:min-h-[120px] md:pt-3"
            >
              <div
                className="group relative flex h-[128px] w-full max-w-[108px] flex-col items-center justify-center overflow-visible rounded-[1.35rem] border-2 border-border-light bg-bg-card px-1.5 py-2.5 shadow-sm transition-[border-color] duration-300 ease-out sm:h-[120px] sm:max-w-[120px] sm:px-2 sm:py-2 md:bg-white/80 md:hover:border-[var(--tool-color)]"
                style={{ '--tool-color': meta.color } as React.CSSProperties}
                aria-label={tool.name}
              >
                {/* md+: pill overlaps top-right corner on hover (reference layout) */}
                <span
                  className="pointer-events-none absolute right-0 top-0 z-20 hidden -translate-y-1/2 translate-x-[22%] whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-extrabold leading-none opacity-0 shadow-md transition-opacity duration-300 ease-out group-hover:opacity-100 md:block"
                  style={{ backgroundColor: meta.color, color: pillTextColor }}
                  aria-hidden
                >
                  {meta.label}
                </span>

                <div className="flex flex-1 items-center justify-center">
                  {getTechIcon(tool.name, 'h-8 w-8 sm:h-10 sm:w-10 md:h-11 md:w-11')}
                </div>

                {/* Mobile: pill label below icon */}
                <span
                  className="mt-2 inline-flex max-w-full items-center justify-center rounded-full px-2 py-0.5 text-center text-[9px] font-extrabold leading-tight sm:text-[10px] md:hidden"
                  style={{ backgroundColor: meta.color, color: pillTextColor }}
                >
                  <span className="truncate">{meta.label}</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-3xl border border-border-light bg-gradient-to-r from-coral/5 to-purple/5 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 bottom-0 left-1/2 w-48 bg-white/20 blur-xl -skew-x-12 pointer-events-none" />

        <div className="space-y-2 text-center md:text-left">
          <h4 className="font-extrabold text-lg sm:text-xl text-text-dark">
            Ready to master these tools in live interactive labs?
          </h4>
          <p className="text-xs sm:text-sm text-text-muted font-medium">
            Join the upcoming {isDevops ? 'Cloud DevOps' : 'Data Science & AI'} cohort and gain verified
            industry skills.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal(activeCourse, 'syllabus')}
          className="w-full md:w-auto px-6 py-3.5 rounded-2xl bg-text-dark text-white font-black text-xs shadow-md whitespace-nowrap cursor-pointer"
        >
          Download Full Tech-Stack Syllabus
        </button>
      </div>
    </section>
  );
}
