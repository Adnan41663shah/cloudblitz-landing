'use client';

import { useMemo, useState } from 'react';
import type { PlacementPartner } from '../data/placement-partners';

function faviconSrc(domain: string) {
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
}

export default function PartnerLogo({
  logo,
  logoAlt,
  displayName,
  brandColor,
  brandBg,
  domain,
}: Pick<PlacementPartner, 'logo' | 'logoAlt' | 'displayName' | 'brandColor' | 'brandBg' | 'domain'>) {
  const sources = useMemo(() => [logo, faviconSrc(domain)], [logo, domain]);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  if (failed || sourceIndex >= sources.length) {
    return (
      <span
        className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-black sm:h-9 sm:w-9 sm:text-base"
        style={{ color: brandColor, backgroundColor: brandBg }}
        aria-hidden
      >
        {displayName.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- external logos with referrer + fallback chain
    <img
      src={sources[sourceIndex]}
      alt={logoAlt}
      width={80}
      height={32}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className="h-7 w-auto max-h-7 max-w-[4.5rem] object-contain transition-transform duration-300 group-hover:scale-110 sm:h-8 sm:max-h-8 sm:max-w-[5rem]"
      onError={() => {
        if (sourceIndex < sources.length - 1) {
          setSourceIndex((i) => i + 1);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}
