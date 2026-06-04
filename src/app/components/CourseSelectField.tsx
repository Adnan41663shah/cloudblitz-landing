'use client';

import { CourseType } from '../types';

export const COURSE_OPTIONS: { value: CourseType; label: string }[] = [
  { value: 'cdec', label: 'Cloud DevOps Engineering (CDEC)' },
  { value: 'X-DSAAI', label: 'Expert in Data Science & AI (X-DSAAI)' },
];

export function getCourseDisplayName(course: CourseType, short = false): string {
  if (course === 'cdec') {
    return short ? 'Cloud DevOps (CDEC)' : 'Cloud DevOps Engineering (CDEC)';
  }
  return short ? 'Data Science & AI (X-DSAAI)' : 'Expert in Data Science & AI (X-DSAAI)';
}

type CourseSelectFieldProps = {
  value: CourseType;
  onChange: (course: CourseType) => void;
  /** Accent for focus ring; defaults to selected course */
  accentCourse?: CourseType;
  size?: 'default' | 'compact';
  required?: boolean;
};

export default function CourseSelectField({
  value,
  onChange,
  accentCourse,
  size = 'default',
  required = true,
}: CourseSelectFieldProps) {
  const accent = accentCourse ?? value;
  const isCdec = accent === 'cdec';
  const focusClass = isCdec
    ? 'focus:border-coral focus:ring-coral/20'
    : 'focus:border-purple focus:ring-purple/20';
  const labelAccent = isCdec ? 'text-coral' : 'text-purple';

  const sizeClass =
    size === 'compact'
      ? 'rounded-xl sm:rounded-2xl px-3 sm:px-3.5 py-1.5 sm:py-2 text-xs sm:text-base'
      : 'rounded-2xl px-4 py-2.5 sm:py-3 text-sm';

  const labelSize =
    size === 'compact'
      ? 'text-[10.5px] sm:text-[11.5px] mb-0.5 sm:mb-1'
      : 'text-[11px] mb-1';

  return (
    <div>
      <label className={`block font-bold uppercase tracking-normal text-text-medium ${labelSize}`}>
        Select Course {required && <span className={`${labelAccent} font-bold`}>*</span>}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as CourseType)}
          required={required}
          className={`w-full border border-border-light bg-slate-50/50 text-text-dark outline-none focus:ring-2 transition-all appearance-none cursor-pointer ${sizeClass} ${focusClass}`}
          aria-label="Select course"
        >
          {COURSE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-text-muted">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
}
