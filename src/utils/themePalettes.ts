import { BackgroundThemeId } from '../types/game';

export interface BackgroundUiPalette {
  id: BackgroundThemeId;
  heroBg: string;
  heroOverlay: string;
  heroBorder: string;
  navbar: string;
  topStripe: string;
  bottomNav: string;
  navActive: string;
  card: string;
  subCard: string;
  doneSubCard: string;
  accentText: string;
  linkText: string;
  mutedText: string;
  progressTrack: string;
  progressFill: string;
  primaryBtn: string;
  ctaCard: string;
  ctaBtn: string;
  badgeBg: string;
}

export const BACKGROUND_UI_PALETTES: Record<BackgroundThemeId, BackgroundUiPalette> = {
  ocean: {
    id: 'ocean',
    heroBg: 'from-cyan-500 via-sky-500 to-amber-400',
    heroOverlay: 'from-sky-600/80 via-cyan-600/65 to-amber-400/55',
    heroBorder: 'border-cyan-200/85',
    navbar: 'bg-gradient-to-r from-white/95 via-cyan-50/95 to-amber-50/95 border-b-2 border-cyan-300/80',
    topStripe: 'from-cyan-400 via-teal-400 to-amber-400',
    bottomNav: 'bg-gradient-to-r from-cyan-50/95 via-white/95 to-amber-50/95 border-t-2 border-cyan-300/80',
    navActive: 'bg-gradient-to-r from-cyan-400 to-teal-500 text-slate-950 shadow-sm',
    card: 'bg-white/92 backdrop-blur-md border-2 border-cyan-300/85 shadow-lg shadow-cyan-500/15 text-slate-900',
    subCard: 'bg-gradient-to-br from-cyan-50/95 to-amber-50/90 border border-cyan-200/90 hover:border-amber-400 text-slate-900',
    doneSubCard: 'bg-gradient-to-br from-emerald-50 to-teal-100/80 border border-emerald-400 text-slate-900',
    accentText: 'text-cyan-700',
    linkText: 'text-sky-600 hover:text-amber-600',
    mutedText: 'text-slate-600',
    progressTrack: 'bg-cyan-100',
    progressFill: 'bg-gradient-to-r from-cyan-400 via-teal-400 to-amber-400',
    primaryBtn: 'bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 text-white shadow-lg shadow-orange-500/25',
    ctaCard: 'bg-gradient-to-br from-cyan-100/95 via-sky-100/90 to-amber-100/90 border-2 border-cyan-300 text-slate-900',
    ctaBtn: 'bg-gradient-to-r from-cyan-500 to-sky-600 hover:brightness-105 text-white',
    badgeBg: 'bg-cyan-100/90 border-cyan-300 text-cyan-800'
  },
  forest: {
    id: 'forest',
    heroBg: 'from-emerald-600 via-teal-500 to-lime-500',
    heroOverlay: 'from-emerald-700/80 via-teal-600/65 to-lime-500/50',
    heroBorder: 'border-lime-200/85',
    navbar: 'bg-gradient-to-r from-white/95 via-emerald-50/95 to-lime-50/95 border-b-2 border-emerald-300/80',
    topStripe: 'from-emerald-400 via-lime-400 to-amber-400',
    bottomNav: 'bg-gradient-to-r from-emerald-50/95 via-white/95 to-lime-50/95 border-t-2 border-emerald-300/80',
    navActive: 'bg-gradient-to-r from-emerald-400 to-lime-500 text-slate-950 shadow-sm',
    card: 'bg-white/92 backdrop-blur-md border-2 border-emerald-300/85 shadow-lg shadow-emerald-500/15 text-slate-900',
    subCard: 'bg-gradient-to-br from-emerald-50/95 to-lime-50/90 border border-emerald-200/90 hover:border-lime-400 text-slate-900',
    doneSubCard: 'bg-gradient-to-br from-lime-100/85 to-emerald-100/85 border border-emerald-400 text-slate-900',
    accentText: 'text-emerald-700',
    linkText: 'text-emerald-600 hover:text-amber-600',
    mutedText: 'text-slate-600',
    progressTrack: 'bg-emerald-100',
    progressFill: 'bg-gradient-to-r from-emerald-400 via-lime-400 to-amber-400',
    primaryBtn: 'bg-gradient-to-r from-lime-400 via-emerald-400 to-teal-500 text-slate-950 shadow-lg shadow-emerald-500/25',
    ctaCard: 'bg-gradient-to-br from-emerald-100/95 via-lime-100/90 to-amber-100/90 border-2 border-emerald-300 text-slate-900',
    ctaBtn: 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-105 text-white',
    badgeBg: 'bg-emerald-100/90 border-emerald-300 text-emerald-800'
  },
  space: {
    id: 'space',
    heroBg: 'from-indigo-600 via-fuchsia-500 to-amber-400',
    heroOverlay: 'from-indigo-700/80 via-purple-600/65 to-pink-500/50',
    heroBorder: 'border-fuchsia-200/85',
    navbar: 'bg-gradient-to-r from-white/95 via-violet-50/95 to-pink-50/95 border-b-2 border-violet-300/80',
    topStripe: 'from-indigo-500 via-fuchsia-500 to-amber-400',
    bottomNav: 'bg-gradient-to-r from-violet-50/95 via-white/95 to-pink-50/95 border-t-2 border-violet-300/80',
    navActive: 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-sm',
    card: 'bg-white/92 backdrop-blur-md border-2 border-violet-300/85 shadow-lg shadow-fuchsia-500/15 text-slate-900',
    subCard: 'bg-gradient-to-br from-violet-50/95 to-pink-50/90 border border-violet-200/90 hover:border-fuchsia-400 text-slate-900',
    doneSubCard: 'bg-gradient-to-br from-fuchsia-50 to-amber-100/75 border border-fuchsia-400 text-slate-900',
    accentText: 'text-violet-700',
    linkText: 'text-fuchsia-600 hover:text-indigo-600',
    mutedText: 'text-slate-600',
    progressTrack: 'bg-violet-100',
    progressFill: 'bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-amber-400',
    primaryBtn: 'bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 text-white shadow-lg shadow-fuchsia-500/25',
    ctaCard: 'bg-gradient-to-br from-violet-100/95 via-fuchsia-100/90 to-amber-100/90 border-2 border-violet-300 text-slate-900',
    ctaBtn: 'bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:brightness-105 text-white',
    badgeBg: 'bg-violet-100/90 border-violet-300 text-violet-800'
  },
  cloud: {
    id: 'cloud',
    heroBg: 'from-pink-500 via-rose-400 to-amber-400',
    heroOverlay: 'from-rose-600/75 via-pink-500/65 to-amber-400/50',
    heroBorder: 'border-pink-200/85',
    navbar: 'bg-gradient-to-r from-white/95 via-pink-50/95 to-amber-50/95 border-b-2 border-pink-300/80',
    topStripe: 'from-pink-400 via-amber-400 to-violet-400',
    bottomNav: 'bg-gradient-to-r from-pink-50/95 via-white/95 to-amber-50/95 border-t-2 border-pink-300/80',
    navActive: 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-sm',
    card: 'bg-white/92 backdrop-blur-md border-2 border-pink-300/85 shadow-lg shadow-pink-500/15 text-slate-900',
    subCard: 'bg-gradient-to-br from-rose-50/95 via-pink-50/90 to-amber-50/90 border border-pink-200/90 hover:border-rose-400 text-slate-900',
    doneSubCard: 'bg-gradient-to-br from-amber-50 to-pink-100/85 border border-pink-400 text-slate-900',
    accentText: 'text-rose-600',
    linkText: 'text-pink-600 hover:text-amber-600',
    mutedText: 'text-slate-600',
    progressTrack: 'bg-pink-100',
    progressFill: 'bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400',
    primaryBtn: 'bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 text-white shadow-lg shadow-rose-500/25',
    ctaCard: 'bg-gradient-to-br from-pink-100/95 via-rose-100/90 to-amber-100/90 border-2 border-pink-300 text-slate-900',
    ctaBtn: 'bg-gradient-to-r from-pink-500 to-rose-500 hover:brightness-105 text-white',
    badgeBg: 'bg-pink-100/90 border-pink-300 text-rose-800'
  },
  meadow: {
    id: 'meadow',
    heroBg: 'from-amber-500 via-orange-400 to-lime-500',
    heroOverlay: 'from-amber-600/75 via-orange-500/60 to-lime-500/50',
    heroBorder: 'border-amber-200/85',
    navbar: 'bg-gradient-to-r from-white/95 via-amber-50/95 to-lime-50/95 border-b-2 border-amber-300/80',
    topStripe: 'from-amber-400 via-lime-400 to-rose-400',
    bottomNav: 'bg-gradient-to-r from-amber-50/95 via-white/95 to-lime-50/95 border-t-2 border-amber-300/80',
    navActive: 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-sm',
    card: 'bg-white/92 backdrop-blur-md border-2 border-amber-300/85 shadow-lg shadow-amber-500/15 text-slate-900',
    subCard: 'bg-gradient-to-br from-amber-50/95 to-lime-50/90 border border-amber-200/90 hover:border-lime-500 text-slate-900',
    doneSubCard: 'bg-gradient-to-br from-lime-100/85 to-amber-100/85 border border-lime-400 text-slate-900',
    accentText: 'text-orange-600',
    linkText: 'text-amber-600 hover:text-lime-600',
    mutedText: 'text-slate-600',
    progressTrack: 'bg-amber-100',
    progressFill: 'bg-gradient-to-r from-amber-400 via-orange-400 to-lime-500',
    primaryBtn: 'bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 text-white shadow-lg shadow-amber-500/25',
    ctaCard: 'bg-gradient-to-br from-amber-100/95 via-yellow-100/90 to-lime-100/90 border-2 border-amber-300 text-slate-900',
    ctaBtn: 'bg-gradient-to-r from-amber-500 to-orange-500 hover:brightness-105 text-white',
    badgeBg: 'bg-amber-100/90 border-amber-300 text-amber-800'
  },
  crystal: {
    id: 'crystal',
    heroBg: 'from-purple-600 via-fuchsia-500 to-cyan-500',
    heroOverlay: 'from-purple-700/80 via-fuchsia-600/65 to-cyan-500/50',
    heroBorder: 'border-purple-200/85',
    navbar: 'bg-gradient-to-r from-white/95 via-purple-50/95 to-cyan-50/95 border-b-2 border-purple-300/80',
    topStripe: 'from-purple-500 via-fuchsia-500 to-cyan-400',
    bottomNav: 'bg-gradient-to-r from-purple-50/95 via-white/95 to-cyan-50/95 border-t-2 border-purple-300/80',
    navActive: 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-sm',
    card: 'bg-white/92 backdrop-blur-md border-2 border-purple-300/85 shadow-lg shadow-purple-500/15 text-slate-900',
    subCard: 'bg-gradient-to-br from-purple-50/95 via-fuchsia-50/90 to-cyan-50/90 border border-purple-200/90 hover:border-cyan-400 text-slate-900',
    doneSubCard: 'bg-gradient-to-br from-cyan-50 to-purple-100/85 border border-purple-400 text-slate-900',
    accentText: 'text-purple-700',
    linkText: 'text-purple-600 hover:text-cyan-600',
    mutedText: 'text-slate-600',
    progressTrack: 'bg-purple-100',
    progressFill: 'bg-gradient-to-r from-purple-500 via-fuchsia-500 to-cyan-400',
    primaryBtn: 'bg-gradient-to-r from-purple-500 via-fuchsia-500 to-cyan-400 text-white shadow-lg shadow-purple-500/25',
    ctaCard: 'bg-gradient-to-br from-purple-100/95 via-fuchsia-100/90 to-cyan-100/90 border-2 border-purple-300 text-slate-900',
    ctaBtn: 'bg-gradient-to-r from-purple-600 to-cyan-500 hover:brightness-105 text-white',
    badgeBg: 'bg-purple-100/90 border-purple-300 text-purple-800'
  },
  sunset: {
    id: 'sunset',
    heroBg: 'from-orange-500 via-rose-500 to-amber-400',
    heroOverlay: 'from-orange-600/80 via-rose-500/65 to-amber-400/50',
    heroBorder: 'border-orange-200/85',
    navbar: 'bg-gradient-to-r from-white/95 via-orange-50/95 to-rose-50/95 border-b-2 border-orange-300/80',
    topStripe: 'from-amber-400 via-orange-500 to-rose-500',
    bottomNav: 'bg-gradient-to-r from-orange-50/95 via-white/95 to-rose-50/95 border-t-2 border-orange-300/80',
    navActive: 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-sm',
    card: 'bg-white/92 backdrop-blur-md border-2 border-orange-300/85 shadow-lg shadow-orange-500/15 text-slate-900',
    subCard: 'bg-gradient-to-br from-orange-50/95 via-amber-50/90 to-rose-50/90 border border-orange-200/90 hover:border-rose-400 text-slate-900',
    doneSubCard: 'bg-gradient-to-br from-amber-50 to-orange-100/85 border border-orange-400 text-slate-900',
    accentText: 'text-orange-600',
    linkText: 'text-rose-600 hover:text-orange-600',
    mutedText: 'text-slate-600',
    progressTrack: 'bg-orange-100',
    progressFill: 'bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500',
    primaryBtn: 'bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-white shadow-lg shadow-orange-500/25',
    ctaCard: 'bg-gradient-to-br from-orange-100/95 via-amber-100/90 to-rose-100/90 border-2 border-orange-300 text-slate-900',
    ctaBtn: 'bg-gradient-to-r from-orange-500 to-rose-500 hover:brightness-105 text-white',
    badgeBg: 'bg-orange-100/90 border-orange-300 text-orange-800'
  },
  candy: {
    id: 'candy',
    heroBg: 'from-pink-500 via-fuchsia-400 to-teal-400',
    heroOverlay: 'from-pink-600/75 via-rose-400/60 to-teal-400/50',
    heroBorder: 'border-pink-200/85',
    navbar: 'bg-gradient-to-r from-white/95 via-pink-50/95 to-teal-50/95 border-b-2 border-pink-300/80',
    topStripe: 'from-pink-400 via-yellow-300 to-teal-400',
    bottomNav: 'bg-gradient-to-r from-pink-50/95 via-white/95 to-teal-50/95 border-t-2 border-pink-300/80',
    navActive: 'bg-gradient-to-r from-pink-500 to-teal-400 text-white shadow-sm',
    card: 'bg-white/92 backdrop-blur-md border-2 border-pink-300/85 shadow-lg shadow-pink-500/15 text-slate-900',
    subCard: 'bg-gradient-to-br from-pink-50/95 via-yellow-50/85 to-teal-50/90 border border-pink-200/90 hover:border-teal-400 text-slate-900',
    doneSubCard: 'bg-gradient-to-br from-teal-50 to-pink-100/85 border border-teal-400 text-slate-900',
    accentText: 'text-pink-600',
    linkText: 'text-teal-600 hover:text-pink-600',
    mutedText: 'text-slate-600',
    progressTrack: 'bg-pink-100',
    progressFill: 'bg-gradient-to-r from-pink-500 via-amber-400 to-teal-400',
    primaryBtn: 'bg-gradient-to-r from-pink-500 via-fuchsia-500 to-teal-400 text-white shadow-lg shadow-pink-500/25',
    ctaCard: 'bg-gradient-to-br from-pink-100/95 via-amber-50/90 to-teal-100/90 border-2 border-pink-300 text-slate-900',
    ctaBtn: 'bg-gradient-to-r from-pink-500 to-teal-500 hover:brightness-105 text-white',
    badgeBg: 'bg-pink-100/90 border-pink-300 text-pink-800'
  },
  sakura: {
    id: 'sakura',
    heroBg: 'from-rose-400 via-pink-400 to-sky-400',
    heroOverlay: 'from-rose-500/75 via-pink-400/60 to-sky-400/50',
    heroBorder: 'border-rose-200/85',
    navbar: 'bg-gradient-to-r from-white/95 via-rose-50/95 to-sky-50/95 border-b-2 border-rose-300/80',
    topStripe: 'from-rose-400 via-pink-300 to-sky-400',
    bottomNav: 'bg-gradient-to-r from-rose-50/95 via-white/95 to-sky-50/95 border-t-2 border-rose-300/80',
    navActive: 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-sm',
    card: 'bg-white/92 backdrop-blur-md border-2 border-rose-300/85 shadow-lg shadow-rose-400/15 text-slate-900',
    subCard: 'bg-gradient-to-br from-rose-50/95 via-pink-50/90 to-sky-50/90 border border-rose-200/90 hover:border-pink-400 text-slate-900',
    doneSubCard: 'bg-gradient-to-br from-pink-50 to-rose-100/85 border border-rose-400 text-slate-900',
    accentText: 'text-rose-600',
    linkText: 'text-rose-600 hover:text-sky-600',
    mutedText: 'text-slate-600',
    progressTrack: 'bg-rose-100',
    progressFill: 'bg-gradient-to-r from-rose-400 via-pink-400 to-sky-400',
    primaryBtn: 'bg-gradient-to-r from-rose-500 via-pink-500 to-sky-500 text-white shadow-lg shadow-rose-400/25',
    ctaCard: 'bg-gradient-to-br from-rose-100/95 via-pink-100/90 to-sky-100/90 border-2 border-rose-300 text-slate-900',
    ctaBtn: 'bg-gradient-to-r from-rose-500 to-pink-500 hover:brightness-105 text-white',
    badgeBg: 'bg-rose-100/90 border-rose-300 text-rose-800'
  },
  aurora: {
    id: 'aurora',
    heroBg: 'from-teal-500 via-cyan-500 to-violet-500',
    heroOverlay: 'from-teal-600/80 via-cyan-500/65 to-violet-600/55',
    heroBorder: 'border-teal-200/85',
    navbar: 'bg-gradient-to-r from-white/95 via-teal-50/95 to-violet-50/95 border-b-2 border-teal-300/80',
    topStripe: 'from-emerald-400 via-cyan-400 to-violet-500',
    bottomNav: 'bg-gradient-to-r from-teal-50/95 via-white/95 to-violet-50/95 border-t-2 border-teal-300/80',
    navActive: 'bg-gradient-to-r from-teal-500 to-violet-500 text-white shadow-sm',
    card: 'bg-white/92 backdrop-blur-md border-2 border-teal-300/85 shadow-lg shadow-cyan-500/15 text-slate-900',
    subCard: 'bg-gradient-to-br from-teal-50/95 via-cyan-50/90 to-violet-50/90 border border-teal-200/90 hover:border-violet-400 text-slate-900',
    doneSubCard: 'bg-gradient-to-br from-emerald-50 to-cyan-100/85 border border-teal-400 text-slate-900',
    accentText: 'text-teal-700',
    linkText: 'text-cyan-600 hover:text-violet-600',
    mutedText: 'text-slate-600',
    progressTrack: 'bg-teal-100',
    progressFill: 'bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-500',
    primaryBtn: 'bg-gradient-to-r from-teal-500 via-cyan-500 to-violet-500 text-white shadow-lg shadow-teal-500/25',
    ctaCard: 'bg-gradient-to-br from-teal-100/95 via-cyan-100/90 to-violet-100/90 border-2 border-teal-300 text-slate-900',
    ctaBtn: 'bg-gradient-to-r from-teal-500 to-violet-500 hover:brightness-105 text-white',
    badgeBg: 'bg-teal-100/90 border-teal-300 text-teal-800'
  }
};

export function getBackgroundPalette(backgroundId?: BackgroundThemeId): BackgroundUiPalette {
  if (backgroundId && BACKGROUND_UI_PALETTES[backgroundId]) {
    return BACKGROUND_UI_PALETTES[backgroundId];
  }
  return BACKGROUND_UI_PALETTES.ocean;
}
