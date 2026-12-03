"use client";

import React from "react";

interface IllustrationProps {
  className?: string;
}

export function WebPlatformIllustration({ className = "w-16 h-16" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <rect x="10" y="18" width="76" height="54" rx="10" fill="#131418" />
      <rect x="14" y="22" width="68" height="46" rx="7" fill="#1E2433" />
      <circle cx="21" cy="28" r="2" fill="#F87171" />
      <circle cx="28" cy="28" r="2" fill="#FBBF24" />
      <circle cx="35" cy="28" r="2" fill="#34D399" />
      <rect x="20" y="36" width="26" height="24" rx="5" fill="#2563EB" fillOpacity="0.85" />
      <rect x="52" y="36" width="24" height="10" rx="4" fill="#334155" />
      <rect x="52" y="50" width="24" height="10" rx="4" fill="#10B981" fillOpacity="0.85" />
      <rect x="34" y="75" width="28" height="4" rx="2" fill="#CBD5E1" />
    </svg>
  );
}

export function MobileEcosystemIllustration({ className = "w-16 h-16" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <rect x="28" y="10" width="40" height="76" rx="11" fill="#131418" />
      <rect x="32" y="15" width="32" height="66" rx="7" fill="#F5EFE6" />
      <rect x="42" y="18" width="12" height="2.5" rx="1.25" fill="#94A3B8" />
      <rect x="37" y="25" width="22" height="16" rx="4" fill="#2563EB" />
      <rect x="37" y="45" width="10" height="12" rx="3" fill="#10B981" />
      <rect x="49" y="45" width="10" height="12" rx="3" fill="#F59E0B" />
      <rect x="37" y="61" width="22" height="12" rx="4" fill="#131418" fillOpacity="0.1" />
      <circle cx="68" cy="26" r="10" fill="#10B981" />
      <path d="M64 26L67 29L73 23" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AiCopilotIllustration({ className = "w-16 h-16" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <rect x="18" y="24" width="60" height="48" rx="16" fill="#131418" />
      <rect x="26" y="34" width="44" height="22" rx="9" fill="#0F172A" stroke="#3B82F6" strokeWidth="2" />
      <circle cx="38" cy="45" r="4" fill="#60A5FA" />
      <circle cx="58" cy="45" r="4" fill="#34D399" />
      <path d="M40 62C44 65 52 65 56 62" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M48 12V24" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
      <circle cx="48" cy="11" r="4.5" fill="#10B981" />
    </svg>
  );
}

export function CloudDevopsIllustration({ className = "w-16 h-16" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <path
        d="M28 58H69C76 58 82 52.5 82 45.5C82 39.2 77.3 34 71.2 33.1C69.1 23.8 60.8 17 50.8 17C39.2 17 29.8 26.2 29.5 37.7C22.4 38.6 17 44.6 17 51.8C17 55.3 21.8 58 28 58Z"
        fill="#2563EB"
      />
      <rect x="24" y="64" width="48" height="16" rx="5" fill="#131418" />
      <circle cx="33" cy="72" r="2.5" fill="#34D399" />
      <circle cx="42" cy="72" r="2.5" fill="#60A5FA" />
      <rect x="52" y="70" width="14" height="4" rx="2" fill="#475569" />
    </svg>
  );
}

export function BlockchainLedgerIllustration({ className = "w-16 h-16" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <path d="M48 14L74 29V59L48 74L22 59V29L48 14Z" fill="#1E293B" stroke="#60A5FA" strokeWidth="2.2" />
      <path d="M48 14V44M48 44L74 29M48 44L22 29M48 44V74" stroke="#93C5FD" strokeWidth="1.8" strokeOpacity="0.6" />
      <circle cx="48" cy="44" r="6" fill="#10B981" />
    </svg>
  );
}

export function DesignGrowthIllustration({ className = "w-16 h-16" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <rect x="14" y="18" width="68" height="60" rx="14" fill="#FFFFFF" stroke="#E2D9CB" strokeWidth="2" />
      <path d="M26 60L42 44L53 53L70 33" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="70" cy="33" r="5" fill="#10B981" />
      <rect x="24" y="28" width="20" height="6" rx="3" fill="#E5DDD0" />
    </svg>
  );
}

export function SupportCareIllustration({ className = "w-16 h-16" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <path d="M48 14L76 26V47C76 64 64 76.5 48 82C32 76.5 20 64 20 47V26L48 14Z" fill="#131418" />
      <path d="M38 48L45 55L59 41" stroke="#34D399" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ContactDeskIllustration({ className = "w-24 h-24" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <rect x="14" y="26" width="66" height="46" rx="14" fill="#2563EB" />
      <rect x="26" y="40" width="42" height="5" rx="2.5" fill="white" fillOpacity="0.9" />
      <rect x="26" y="51" width="28" height="5" rx="2.5" fill="white" fillOpacity="0.6" />
      <path d="M30 72L22 82V72H30Z" fill="#2563EB" />

      <rect x="44" y="56" width="62" height="40" rx="14" fill="#1E293B" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
      <circle cx="62" cy="76" r="8" fill="#10B981" />
      <path d="M58.5 76L61 78.5L66 73.5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="76" y="70" width="20" height="4" rx="2" fill="white" fillOpacity="0.85" />
      <rect x="76" y="78" width="14" height="4" rx="2" fill="#94A3B8" />
    </svg>
  );
}

export const SERVICE_ILLUSTRATIONS: Record<string, React.ComponentType<IllustrationProps>> = {
  web: WebPlatformIllustration,
  mobile: MobileEcosystemIllustration,
  ai: AiCopilotIllustration,
  cloud: CloudDevopsIllustration,
  blockchain: BlockchainLedgerIllustration,
  design: DesignGrowthIllustration,
  support: SupportCareIllustration,
};
