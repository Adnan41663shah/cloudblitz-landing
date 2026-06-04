'use client';

import React, { useState } from 'react';
import { CourseType, SyllabusModule } from '../types';

interface SyllabusProps {
  activeCourse: CourseType;
  openModal: (course: CourseType, purpose?: 'syllabus' | 'consultation' | 'quick') => void;
}

const cdecSyllabus: SyllabusModule[] = [
  {
    id: 1,
    title: 'Module 1: Introduction to CDEC & SDLC Foundations',
    subtitle: 'IT Team Dynamics & Software Architectures',
    topics: [
      'How IT Companies work [Team dynamics, roles & real-world setups]',
      'What is an Application & Stages of the Application Development Life Cycle',
      'Monolithic vs Microservices vs Serverless Architectures',
      'Developers vs Testers vs DevOps Engineers',
      'Why DevOps? Core value proposition & Real-time production operations',
      'What is an API and its common enterprise uses',
      'Understanding Cloud Native Applications'
    ]
  },
  {
    id: 2,
    title: 'Module 2: Linux Administration & Core Systems',
    subtitle: 'The Absolute Foundation of DevOps Operations',
    topics: [
      'What is Linux? Architecture, Shells & core Kernel layers',
      'Basic commands, working with files, and terminal Editors (Vim/Nano)',
      'Understanding the Linux File System Hierarchy & permissions models',
      'Input/Output Redirections, Pipes, and standard streams',
      'User Administration, groups, and Permission Management',
      'Archiving, text filtering (grep/sed), and cron job scheduling',
      'Linux Package Management, package dependencies & custom installations',
      'Linux Networking concepts & system process management'
    ]
  },
  {
    id: 3,
    title: 'Module 3: Collaborative SCM with Git & GitHub',
    subtitle: 'Code Versioning & Branching Strategies',
    topics: [
      'Git fundamentals: installation, initialization & working directories',
      'Branching Strategies: Gitflow, Feature Branching, and Trunk-based development',
      'Working with Git remotes: GitHub, GitLab, and BitBucket',
      'Managing PRs (Pull Requests), reviews, code sync, and stash controls',
      'Implementing branch protection policies and collaboration guidelines'
    ]
  },
  {
    id: 4,
    title: 'Module 4: Enterprise Cloud Computing on AWS',
    subtitle: 'Architecting Resilient Multi-Region Infrastructures',
    topics: [
      'What is Cloud Computing? Traditional vs Cloud Hosting paradigms',
      'AWS Cloud Architecture, VPC core networking, subnets & routing tables',
      'IAM Foundations (Users, Groups, Roles, Policies) & AWS Pricing Calculator',
      'Compute Services: EC2, Elastic Load Balancer (ELB), and Auto Scaling',
      'Storage Services: Simple Storage Service (S3), EBS volumes, and EFS shares',
      'Serverless computing using AWS Lambda & Managed databases (RDS, MongoDB)',
      'Infrastructure logging via CloudWatch & Container Insights analytics'
    ]
  },
  {
    id: 5,
    title: 'Module 5: Containerization with Docker',
    subtitle: 'Isolating & Standardizing Environments',
    topics: [
      'Docker introduction: Microservices packaging & image layers',
      'Virtualization vs Containerization concepts & engine designs',
      'Docker Commands for container lifecycles, execution & inspects',
      'Writing highly optimized Multi-stage Dockerfiles',
      'Container networking (Bridges, host, overlays) & volume mounts',
      'Docker Compose for multi-container application coordination',
      'Deploying a full three-tier application using Docker'
    ]
  },
  {
    id: 6,
    title: 'Module 6: Container Orchestration with Kubernetes',
    subtitle: 'High Availability Scale & Operations',
    topics: [
      'Kubernetes Architecture: Control Plane, worker nodes, and API Server',
      'Deploying K8s clusters using Kubeadm, AWS EKS, and MiniKube',
      'Core K8s Objects: Pods, Deployments, ReplicaSets, and DaemonSets',
      'Configuring ConfigMaps, Secrets, PV (Persistent Volumes) & PVCs',
      'Kubernetes Networking, Services (ClusterIP, NodePort, LoadBalancer), and Ingress',
      'Writing YAML manifests & package manager deployments via Helm charts',
      'Deploying and scaling three-tier systems on Kubernetes'
    ]
  },
  {
    id: 7,
    title: 'Module 7: Infrastructure as Code (IaC) with Terraform',
    subtitle: 'Automated Declarative Cloud Deployments',
    topics: [
      'Introduction to Terraform, CLI commands, and HCL declarative syntax',
      'Understanding Terraform providers, provisioners, and resource blocks',
      'Building highly modular, reusable, and secure Terraform configurations',
      'Managing Terraform state files, state locking, and remote backends (S3/DynamoDB)',
      'Leveraging dynamic blocks, variables, expressions, and cloud data sources',
      'Deploying a complete three-tier VPC architecture on AWS using Terraform'
    ]
  },
  {
    id: 8,
    title: 'Module 8: Continuous Integration & Deployment (CI/CD)',
    subtitle: 'Building Robust Automated DevOps Pipelines',
    topics: [
      'Jenkins installation, setup, and master-slave distributed agent layout',
      'Creating free-style, multi-branch, and parameterized build pipelines',
      'Writing professional declarative Jenkinsfiles with plugins',
      'Building CI/CD pipelines via GitHub Actions & GitLab CI yaml workflows',
      'Deploying cloud infrastructure automations using Jenkins & Terraform',
      'Building end-to-end automated pipelines for three-tier app deployments'
    ]
  },
  {
    id: 9,
    title: 'Module 9: Observability & Monitoring with Datadog',
    subtitle: 'Enterprise Monitoring & Performance Metrics',
    topics: [
      'Introduction to Datadog, architecture, and Datadog Agent installation',
      'Configuring dashboards, metric collection rules, and threshold alerts',
      'Logs management, log parsing, and infrastructure monitoring',
      'Distributed application tracing and transaction monitoring'
    ]
  },
  {
    id: 10,
    title: 'Module 10: Operations Automation with Python & Shell Scripting',
    subtitle: 'Script-Driven DevOps & Cloud Systems',
    topics: [
      'Introduction to Shell scripting structure, variables, inputs, and commands',
      'Conditions and loops (for/while/if-else) & text processors (SED/AWK)',
      'Automated local tasks, SORT, UNIQ, and hosting websites via scripts',
      'Python programming syntax, core data types, lists, dictionaries, and OOP',
      'Python file handling, exception handling, and custom module building',
      'Automating AWS Cloud resource operations using Python and Boto3 SDK'
    ]
  },
  {
    id: 11,
    title: 'Module 11: Multi-Cloud Competency: Azure & GCP (OFFER)',
    subtitle: 'Cross-Cloud Deployments & Operations',
    topics: [
      'Introduction to Microsoft Azure Cloud & compute services (VMs)',
      'Azure storage structures, virtual networking, and Azure Monitoring alerts',
      'Introduction to Google Cloud Platform (GCP) & compare GCP vs AWS resources',
      'GCP IAM controls, Cloud Storage, Compute Engines & VPC configs',
      'Cloud Monitoring and logging operations inside GCP'
    ]
  }
];

const xdsaiSyllabus: SyllabusModule[] = [
  {
    id: 1,
    title: 'Module 1: Core & Advance Python Programming',
    subtitle: 'Core Engineering & Data Manipulation',
    topics: [
      'Introduction to Data Science & Introduction to Python',
      'Play with Variables, Data Types & Python Expressions',
      'Conditional Statements, Loops, Iterations & Designing Patterns',
      'Data Structure: List, Tuples, Sets & Dictionaries',
      'Functions in Python & OOP Principles structure code',
      'Regular Expressions (Regex) & Optical Character Recognition (OCR)',
      'Handle Error and Exceptions & Package Management in Python',
      'Data Manipulation with Pandas Arrays in Python',
      'Statistical Analysis with Numpy',
      'Data Visualization & Working with Data Files',
      'Advance Data Manipulation Techniques'
    ]
  },
  {
    id: 2,
    title: 'Module 2: SQL - Structured Query Language',
    subtitle: 'Data Architecture, Queries & Operations',
    topics: [
      'Introduction to SQL & Data Query Basics',
      'DDL (Data Definition Language) & Constraints in SQL',
      'DML (Data Manipulation Language) & DTL Essentials',
      'Joining Tables & Aggregate Functions',
      'Understanding Clauses & Connecting to Database using Python'
    ]
  },
  {
    id: 3,
    title: 'Module 3: Statistics for Data Analytics',
    subtitle: 'Probability, Distributions & Inferential Testing',
    topics: [
      'Introduction to Statistics & Descriptive Statistics',
      'Measure of Dispersion & Probability Fundamentals',
      'Graphs / Charts in Statistics',
      'Inferential Statistics & Hypothesis Testing',
      'CHI-Square Testing'
    ]
  },
  {
    id: 4,
    title: 'Module 4: Machine Learning Core',
    subtitle: 'Supervised & Unsupervised Systems',
    topics: [
      'Introduction to Machine Learning & Supervised Machine Learning',
      'Regression Analysis & Classification Techniques',
      'Unsupervised Machine Learning',
      'Underfitting and Overfitting in ML',
      'Hyperparameter Tuning & Balancing Precision'
    ]
  },
  {
    id: 5,
    title: 'Module 5: Deep Learning Systems',
    subtitle: 'Neural Network Architectures',
    topics: [
      'Introduction to Deep Learning & Basics of Neural Network',
      'Artificial Neural Network & Deep Learning Frameworks',
      'Convolutional Neural Network & Recurrent Neural Network',
      'Generative Adversarial Network',
      'Natural Language Processing',
      'Transformers and Attention Mechanisms'
    ]
  },
  {
    id: 6,
    title: 'Module 6: Artificial Intelligence & Generative Models',
    subtitle: 'Mastering Advanced Cognitive Systems',
    topics: [
      'Fundamentals of Artificial Intelligence',
      'Problem Solving and Search Algorithms & Knowledge Engineering',
      'Application of game theory & AI in Sentiment Analysis',
      'AI in Core Business & Deep Dive with Generative Model',
      'Transfer Learning & Fine Tuning Models',
      'Graph Neural Networks & Social Network Analysis'
    ]
  },
  {
    id: 7,
    title: 'Module 7: Business Intelligence (BI) & Advance Excel',
    subtitle: 'Visual Analytics & Interactive C-Suite Dashboards',
    topics: [
      'Introduction to BI tools & Introduction to Tableau',
      'Basic Data Operations & Graphs in Tableau',
      'Sets Tableau Calculations & Interactive Dashboards',
      'BI Case Studies & Introduction to Excel',
      'Conditional Formatting & Data Analysis Functions',
      'Pivot Tables, Data Validation & Excel in Data Science'
    ]
  },
  {
    id: 8,
    title: 'Module 8: R-Programming in Data Science',
    subtitle: 'Alternative Statistical & Programming Stack',
    topics: [
      'Introduction to R-Programming and R-Studio',
      'Play with Variables, Data Types & Python Expressions in R',
      'Conditional Statements, Loops & Iterations in R',
      'Vector and Matrix in R & Arrays, List, DataFrames',
      'Strings and Manipulation & Machine Learning in R'
    ]
  }
];

export default function Syllabus({ activeCourse, openModal }: SyllabusProps) {
  const [expandedModule, setExpandedModule] = useState<number | null>(null);

  const syllabus = activeCourse === 'cdec' ? cdecSyllabus : xdsaiSyllabus;
  const displayedSyllabus = syllabus.slice(0, 2);
  const remainingCount = syllabus.length - displayedSyllabus.length;
  const isCdec = activeCourse === 'cdec';
  const accent = isCdec
    ? {
        border: 'border-coral/25',
        ring: 'ring-coral/10',
        badge: 'bg-coral/10 text-coral',
        icon: 'bg-coral/10 text-coral border-coral/15',
        expanded: 'border-coral shadow-lg shadow-coral/5',
        chevron: 'border-coral bg-coral text-white',
        bullet: 'bg-coral/10 text-coral',
        link: 'text-coral hover:text-coral/80',
        ctaBorder: 'border-coral/25 hover:border-coral/40',
        ctaBg: 'from-coral/5 via-white to-purple/5',
      }
    : {
        border: 'border-purple/25',
        ring: 'ring-purple/10',
        badge: 'bg-purple/10 text-purple',
        icon: 'bg-purple/10 text-purple border-purple/15',
        expanded: 'border-purple shadow-lg shadow-purple/5',
        chevron: 'border-purple bg-purple text-white',
        bullet: 'bg-purple/10 text-purple',
        link: 'text-purple hover:text-purple/80',
        ctaBorder: 'border-purple/25 hover:border-purple/40',
        ctaBg: 'from-purple/5 via-white to-indigo/5',
      };

  const toggleModule = (id: number) => {
    setExpandedModule(expandedModule === id ? null : id);
  };

  const openSyllabusDownload = () => openModal(activeCourse, 'syllabus');

  return (
    <section
      id="syllabus"
      className="section-container py-12 sm:py-16 lg:py-20"
    >
      {/* Mobile / tablet: section intro above the two-column layout */}
      <header className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 lg:hidden">
        <span
          className={`inline-flex text-[10px] font-extrabold uppercase tracking-normal px-3.5 py-1.5 rounded-full ${accent.badge}`}
        >
          Full-Scale Curriculums
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-text-dark tracking-normal leading-[1.12]">
          Syllabus Engineered for{' '}
          <span className="text-gradient block sm:inline">Production Readiness</span>
        </h2>
        <p className="text-sm sm:text-base text-text-medium leading-relaxed">
          We skip basic introductions and focus on enterprise tools, scaling concepts, and
          industry-standard pipeline design—the skills hiring teams actually evaluate.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-stretch">
        {/* Left: intro (desktop) + download card */}
        <div className="flex flex-col gap-5 sm:gap-6 order-2 lg:order-1 min-h-0 h-full">
          <header className="hidden lg:block space-y-3 sm:space-y-4 shrink-0">
            <span
              className={`inline-flex text-[10px] font-extrabold uppercase tracking-normal px-3.5 py-1.5 rounded-full ${accent.badge}`}
            >
              Full-Scale Curriculums
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text-dark tracking-normal leading-[1.12]">
              Syllabus Engineered for{' '}
              <span className="text-gradient block sm:inline">Production Readiness</span>
            </h2>
            <p className="text-sm sm:text-base text-text-medium leading-relaxed max-w-xl">
              We skip basic introductions and focus on enterprise tools, scaling concepts, and
              industry-standard pipeline design—the skills hiring teams actually evaluate.
            </p>
          </header>

          <div
            className={`relative flex flex-1 flex-col rounded-3xl border bg-white p-5 sm:p-6 shadow-md overflow-hidden min-h-[280px] lg:min-h-0 ${accent.border}`}
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 w-full bg-gradient-brand" />

            <div className="flex-1 flex flex-col gap-4 sm:gap-5">
              <div className="flex items-start gap-3 sm:gap-4">
                <div
                  className={`flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl border ${accent.icon}`}
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm sm:text-base font-semibold text-text-dark">
                    Interactive Practice Sandbox
                  </h4>
                  <p className="text-xs sm:text-[13px] text-text-muted mt-0.5 leading-relaxed">
                    No local setup—run labs in a cloud sandbox from day one.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-coral/10 text-coral border border-coral/15">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm sm:text-base font-semibold text-text-dark">
                    Capstone Architecture Labs
                  </h4>
                  <p className="text-xs sm:text-[13px] text-text-muted mt-0.5 leading-relaxed">
                    Deploy full-stack configurations to real cloud environments.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={openSyllabusDownload}
              className="mt-5 sm:mt-6 w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-brand hover:opacity-95 text-white font-bold text-xs sm:text-sm py-3.5 sm:py-4 shadow-lg shadow-coral/10 cursor-pointer transition-all active:scale-[0.98]"
            >
              <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              <span>Download Full Syllabus PDF</span>
            </button>
          </div>
        </div>

        {/* Right: modules + continue CTA — first on mobile */}
        <div className="flex flex-col gap-3 sm:gap-4 order-1 lg:order-2 min-h-0 h-full">
          {displayedSyllabus.map((mod) => {
            const isExpanded = expandedModule === mod.id;
            return (
              <div
                key={mod.id}
                className={`rounded-2xl border bg-white transition-all duration-300 shrink-0 ${
                  isExpanded ? accent.expanded : 'border-border-light hover:border-slate-300/80 shadow-sm'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-left outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-coral/40 rounded-2xl"
                  aria-expanded={isExpanded}
                >
                  <div className="min-w-0 space-y-1">
                    <span className="block text-[11px] sm:text-xs font-semibold text-text-muted uppercase tracking-normal">
                      {mod.subtitle}
                    </span>
                    <h3 className="text-sm sm:text-base font-semibold text-text-dark leading-snug pr-2">
                      {mod.title}
                    </h3>
                  </div>

                  <div
                    className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isExpanded
                        ? accent.chevron + ' rotate-180'
                        : 'border-border-light text-text-muted bg-slate-50'
                    }`}
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 border-t border-border-light bg-slate-50/60 rounded-b-2xl">
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3 mt-3">
                        {mod.topics.map((topic, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span
                              className={`mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${accent.bullet}`}
                            >
                              <span className={`h-1.5 w-1.5 rounded-full ${isCdec ? 'bg-coral' : 'bg-purple'}`} />
                            </span>
                            <span className="min-w-0 text-xs sm:text-sm font-medium text-text-medium leading-relaxed">
                              {topic}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Fills remaining column height; aligns with left card bottom */}
          <div
            className={`relative flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed p-5 sm:p-6 text-center overflow-hidden transition-colors duration-300 bg-gradient-to-br ${accent.ctaBg} ${accent.ctaBorder} min-h-[140px]`}
          >
            <div className="absolute -right-12 -bottom-12 h-28 w-28 rounded-full bg-purple/10 blur-2xl pointer-events-none" />
            <div className="absolute -left-12 -top-12 h-28 w-28 rounded-full bg-coral/10 blur-2xl pointer-events-none" />

            <div className="relative space-y-2.5 sm:space-y-3 max-w-md">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] font-extrabold tracking-normal uppercase ${accent.badge}`}
              >
                <span aria-hidden>★</span> Curriculum continues
              </span>
              <h4 className="text-sm sm:text-base lg:text-lg font-bold text-text-dark leading-snug">
                Explore {remainingCount} more modules in the full PDF
              </h4>
              <p className="text-xs sm:text-sm text-text-medium leading-relaxed">
                Download the complete syllabus PDF to unlock all remaining chapters with the{' '}
                <button
                  type="button"
                  onClick={openSyllabusDownload}
                  className={`font-bold underline underline-offset-2 decoration-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded-sm px-0.5 ${accent.link} ${isCdec ? 'focus-visible:ring-coral/40' : 'focus-visible:ring-purple/40'}`}
                >
                  Download Syllabus
                </button>{' '}
                form—it takes under a minute.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
