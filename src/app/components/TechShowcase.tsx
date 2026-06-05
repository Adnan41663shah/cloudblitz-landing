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
  SiGitlab,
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
  SiHelm,
  SiUbuntu,
  SiPandas,
  SiNumpy,
  SiJupyter,
  SiHuggingface,
  SiLangchain,
  SiApachespark,
  SiMongodb,
} from 'react-icons/si';

interface Tool {
  id: string;
  name: string;
}

interface ShowcaseProps {
  activeCourse: CourseType;
  openModal: (course: CourseType, purpose?: 'syllabus' | 'consultation' | 'quick') => void;
}

/** Exactly 16 tools — Cloud DevOps (CDEC) */
const DEVOPS_TOOLS: Tool[] = [
  { id: 'aws', name: 'Amazon Web Services (AWS)' },
  { id: 'azure', name: 'Microsoft Azure' },
  { id: 'gcp', name: 'Google Cloud' },
  { id: 'docker', name: 'Docker' },
  { id: 'kubernetes', name: 'Kubernetes' },
  { id: 'helm', name: 'Helm' },
  { id: 'terraform', name: 'Terraform' },
  { id: 'jenkins', name: 'Jenkins' },
  { id: 'ansible', name: 'Ansible' },
  { id: 'git', name: 'Git' },
  { id: 'github', name: 'GitHub' },
  { id: 'gitlab', name: 'GitLab' },
  { id: 'prometheus', name: 'Prometheus' },
  { id: 'grafana', name: 'Grafana' },
  { id: 'linux', name: 'Linux' },
  { id: 'python', name: 'Python' },
];

/** Exactly 16 tools — Data Science & AI (X-DSAAI) */
const DATA_SCIENCE_TOOLS: Tool[] = [
  { id: 'python', name: 'Python Programming' },
  { id: 'sql', name: 'SQL (Structured Query Language)' },
  { id: 'r', name: 'R-Programming' },
  { id: 'pandas', name: 'Pandas' },
  { id: 'numpy', name: 'NumPy' },
  { id: 'scikit', name: 'Scikit-Learn' },
  { id: 'pytorch', name: 'PyTorch' },
  { id: 'tensorflow', name: 'TensorFlow' },
  { id: 'jupyter', name: 'Jupyter' },
  { id: 'genai', name: 'Generative AI & LLMs' },
  { id: 'huggingface', name: 'Hugging Face' },
  { id: 'langchain', name: 'LangChain' },
  { id: 'tableau', name: 'Tableau' },
  { id: 'powerbi', name: 'Power BI' },
  { id: 'spark', name: 'Apache Spark' },
  { id: 'aws', name: 'Amazon Web Services (AWS)' },
];

type ToolMeta = {
  label: string;
  color: string;
};

const TOOL_META: Record<string, ToolMeta> = {
  aws: { label: 'AWS', color: '#FF9900' },
  azure: { label: 'Azure', color: '#0089D6' },
  gcp: { label: 'Google Cloud', color: '#4285F4' },
  docker: { label: 'Docker', color: '#2496ED' },
  kubernetes: { label: 'Kubernetes', color: '#326CE5' },
  helm: { label: 'Helm', color: '#0F1689' },
  terraform: { label: 'Terraform', color: '#844FBA' },
  jenkins: { label: 'Jenkins', color: '#D24939' },
  ansible: { label: 'Ansible', color: '#EE0000' },
  git: { label: 'Git', color: '#F05032' },
  github: { label: 'GitHub', color: '#181717' },
  gitlab: { label: 'GitLab', color: '#FC6D26' },
  prometheus: { label: 'Prometheus', color: '#E6522C' },
  grafana: { label: 'Grafana', color: '#F47A20' },
  linux: { label: 'Linux', color: '#E95420' },
  python: { label: 'Python', color: '#3776AB' },
  sql: { label: 'SQL', color: '#4169E1' },
  r: { label: 'R', color: '#276DC3' },
  pandas: { label: 'Pandas', color: '#150458' },
  numpy: { label: 'NumPy', color: '#013243' },
  scikit: { label: 'Scikit-Learn', color: '#F7931E' },
  pytorch: { label: 'PyTorch', color: '#EE4C2C' },
  tensorflow: { label: 'TensorFlow', color: '#FF6F00' },
  jupyter: { label: 'Jupyter', color: '#F37626' },
  genai: { label: 'Gen AI & LLMs', color: '#10A37F' },
  huggingface: { label: 'Hugging Face', color: '#FFD21E' },
  langchain: { label: 'LangChain', color: '#1C3C3C' },
  tableau: { label: 'Tableau', color: '#E97627' },
  powerbi: { label: 'Power BI', color: '#F2C811' },
  spark: { label: 'Apache Spark', color: '#E25A1C' },
  mongodb: { label: 'MongoDB', color: '#47A248' },
};

const getToolMeta = (id: string, fallbackName: string): ToolMeta =>
  TOOL_META[id] ?? { label: fallbackName, color: '#64748b' };

const getPillTextColor = (brandColor: string): string => {
  const hex = brandColor.toUpperCase();
  if (hex === '#F2C811' || hex === '#F7931E' || hex === '#FFD21E') return '#0f172a';
  return '#ffffff';
};

const PowerBiIcon = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <rect x="3" y="13" width="4.5" height="7" rx="0.75" fill="#F2C811" />
    <rect x="9.75" y="8" width="4.5" height="12" rx="0.75" fill="#F2B211" />
    <rect x="16.5" y="3" width="4.5" height="17" rx="0.75" fill="#E29611" />
  </svg>
);

const FallbackIcon = ({ className }: { className: string }) => (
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

const getTechIcon = (id: string, className: string) => {
  const { color } = getToolMeta(id, id);

  switch (id) {
    case 'github':
      return <SiGithub style={{ color }} className={className} />;
    case 'git':
      return <SiGit style={{ color }} className={className} />;
    case 'gitlab':
      return <SiGitlab style={{ color }} className={className} />;
    case 'prometheus':
      return <SiPrometheus style={{ color }} className={className} />;
    case 'grafana':
      return <SiGrafana style={{ color }} className={className} />;
    case 'aws':
      return <FaAws style={{ color }} className={className} />;
    case 'gcp':
      return <SiGooglecloud style={{ color }} className={className} />;
    case 'azure':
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
    case 'docker':
      return <SiDocker style={{ color }} className={className} />;
    case 'kubernetes':
      return <SiKubernetes style={{ color }} className={className} />;
    case 'helm':
      return <SiHelm style={{ color }} className={className} />;
    case 'terraform':
      return <SiTerraform style={{ color }} className={className} />;
    case 'jenkins':
      return <SiJenkins style={{ color }} className={className} />;
    case 'ansible':
      return <SiAnsible style={{ color }} className={className} />;
    case 'linux':
      return <SiUbuntu style={{ color }} className={className} />;
    case 'python':
      return <SiPython style={{ color }} className={className} />;
    case 'sql':
      return <SiPostgresql style={{ color }} className={className} />;
    case 'r':
      return <SiR style={{ color }} className={className} />;
    case 'pandas':
      return <SiPandas style={{ color }} className={className} />;
    case 'numpy':
      return <SiNumpy style={{ color }} className={className} />;
    case 'scikit':
      return <SiScikitlearn style={{ color }} className={className} />;
    case 'pytorch':
      return <SiPytorch style={{ color }} className={className} />;
    case 'tensorflow':
      return <SiTensorflow style={{ color }} className={className} />;
    case 'jupyter':
      return <SiJupyter style={{ color }} className={className} />;
    case 'genai':
      return <SiOpenai style={{ color }} className={className} />;
    case 'huggingface':
      return <SiHuggingface style={{ color }} className={className} />;
    case 'langchain':
      return <SiLangchain style={{ color }} className={className} />;
    case 'tableau':
      return <IoLogoTableau style={{ color }} className={className} />;
    case 'powerbi':
      return <PowerBiIcon className={className} />;
    case 'spark':
      return <SiApachespark style={{ color }} className={className} />;
    case 'mongodb':
      return <SiMongodb style={{ color }} className={className} />;
    default:
      return <FallbackIcon className={className} />;
  }
};

function ToolCard({ tool }: { tool: Tool }) {
  const meta = getToolMeta(tool.id, tool.name);
  const pillTextColor = getPillTextColor(meta.color);
  const iconClass = 'h-7 w-7 sm:h-9 sm:w-9 md:h-10 md:w-10';

  return (
    <div className="flex min-h-[112px] items-center justify-center overflow-visible sm:min-h-[118px] md:min-h-[124px]">
      <div
        className="group relative flex h-full w-full max-w-[92px] flex-col items-center justify-center overflow-visible rounded-2xl border-2 border-border-light bg-bg-card px-1 py-2 shadow-sm transition-[border-color] duration-300 ease-out min-[400px]:max-w-[100px] sm:max-w-[110px] sm:rounded-[1.25rem] sm:px-1.5 sm:py-2.5 md:max-w-[120px] md:bg-white/80 md:hover:border-[var(--tool-color)]"
        style={{ '--tool-color': meta.color } as React.CSSProperties}
        aria-label={tool.name}
      >
        <span
          className="pointer-events-none absolute right-0 top-0 z-20 hidden -translate-y-1/2 translate-x-[18%] whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-extrabold leading-none opacity-0 shadow-md transition-opacity duration-300 ease-out group-hover:opacity-100 lg:block"
          style={{ backgroundColor: meta.color, color: pillTextColor }}
          aria-hidden
        >
          {meta.label}
        </span>

        <div className="flex flex-1 items-center justify-center pt-1">
          {getTechIcon(tool.id, iconClass)}
        </div>

        <span
          className="mt-1.5 inline-flex max-w-full items-center justify-center rounded-full px-1.5 py-0.5 text-center text-[8px] font-extrabold leading-tight sm:px-2 sm:text-[9px] lg:hidden"
          style={{ backgroundColor: meta.color, color: pillTextColor }}
        >
          <span className="truncate">{meta.label}</span>
        </span>
      </div>
    </div>
  );
}

export default function TechShowcase({ activeCourse, openModal }: ShowcaseProps) {
  const isDevops = activeCourse === 'cdec';
  const tools = isDevops ? DEVOPS_TOOLS : DATA_SCIENCE_TOOLS;

  return (
    <section
      id="tools-showcase"
      className="section-container py-16 sm:py-20 border-t border-border-light relative overflow-x-clip"
    >
      <div className="absolute top-10 right-0 w-72 h-72 bg-coral/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-72 h-72 bg-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3 sm:space-y-4">
        <span className="text-[10px] font-extrabold uppercase text-coral tracking-normal bg-coral/10 px-3.5 py-1.5 rounded-full">
          Hands-on Toolkit
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-text-dark tracking-normal">
          Technologies & Tools <span className="text-gradient">You Will Master</span>
        </h2>
        <p className="text-xs sm:text-sm text-text-muted font-medium px-2">
          {isDevops
            ? '16 production-grade DevOps & cloud tools covered in live labs'
            : '16 industry-standard data science & AI tools covered in live labs'}
        </p>
      </div>

      {/* 16 tools: 2×8 mobile → 4×4 tablet → 8×2 desktop */}
      <div
        key={activeCourse}
        className="mx-auto mb-12 sm:mb-16 grid w-full max-w-5xl grid-cols-2 gap-3 gap-y-4 min-[480px]:grid-cols-4 min-[480px]:gap-x-3 min-[480px]:gap-y-5 sm:gap-4 md:gap-5 lg:grid-cols-8 lg:gap-x-4 lg:gap-y-6"
      >
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>

      <div className="rounded-3xl border border-border-light bg-gradient-to-r from-coral/5 to-purple/5 p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 relative overflow-hidden">
        <div className="absolute top-0 bottom-0 left-1/2 w-48 bg-white/20 blur-xl -skew-x-12 pointer-events-none" />

        <div className="space-y-2 text-center md:text-left min-w-0">
          <h4 className="font-extrabold text-base sm:text-lg md:text-xl text-text-dark">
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
          className="w-full md:w-auto shrink-0 px-6 py-3.5 rounded-2xl bg-text-dark text-white font-black text-xs shadow-md whitespace-nowrap cursor-pointer touch-manipulation"
        >
          Download Full Tech-Stack Syllabus
        </button>
      </div>
    </section>
  );
}
