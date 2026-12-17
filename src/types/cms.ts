import type { ArchiveItem, ReferenceLogo } from "@/data/portfolio-archive";

export interface CmsNavLink {
  label: string;
  href: string;
}

export interface CmsStatItem {
  value: string;
  label: string;
}

export interface CmsHeroPreview {
  code: string;
  title: string;
  shortDesc: string;
  caption: string;
  tag: string;
  image: string;
  anchor: string;
}

export interface CmsProblemItem {
  code: string;
  problemTitle: string;
  problemDesc: string;
  solutionTitle: string;
  solutionDesc: string;
}

export interface CmsServiceSubItem {
  name: string;
  desc: string;
}

export interface CmsServiceItem {
  id: string;
  number: string;
  tag: string;
  title: string;
  plainSummary: string;
  visual: string;
  items: CmsServiceSubItem[];
  companyBenefit: string;
  contactTopic: string;
}

export interface CmsCredentialItem {
  code: string;
  title: string;
  desc: string;
}

export interface CmsReelLink {
  title: string;
  url: string;
}

export interface CmsContent {
  site: {
    name: string;
    brandDot: string;
    roleBadge: string;
    roleTitle: string;
    description: string;
    email: string;
    phoneDisplay: string;
    phoneRaw: string;
    whatsappUrl: string;
    instagramUrl?: string;
    instagramHandle?: string;
    facebookUrl?: string;
    location: string;
    navLinks: CmsNavLink[];
    contactTopics: string[];
  };
  hero: {
    line1: string;
    line2: string;
    line3Italic: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    stats: CmsStatItem[];
    tickerItems: string[];
    previewServices: CmsHeroPreview[];
  };
  problems: {
    eyebrow: string;
    headingPrefix: string;
    headingItalic: string;
    headingSuffix: string;
    subheading: string;
    ctaEyebrow: string;
    ctaText: string;
    ctaButton: string;
    items: CmsProblemItem[];
  };
  servicesSection: {
    eyebrow: string;
    headingPrefix: string;
    headingItalic: string;
    subheading: string;
    items: CmsServiceItem[];
  };
  referencesSection: {
    eyebrow: string;
    headingPrefix: string;
    headingItalic: string;
    subheading: string;
    items: ReferenceLogo[];
  };
  portfolioSection: {
    eyebrow: string;
    headingPrefix: string;
    headingItalic: string;
    subheading: string;
    items: ArchiveItem[];
    reelsLinks: CmsReelLink[];
  };
  about: {
    eyebrow: string;
    headingPrefix: string;
    headingItalic: string;
    paragraphs: string[];
    credentials: CmsCredentialItem[];
  };
  contact: {
    eyebrow: string;
    headingPrefix: string;
    headingItalic: string;
    subheading: string;
    formTitle: string;
    formSubtitle: string;
    badgeText: string;
    whatsappTitle: string;
    whatsappSubtitle: string;
    privacyNote: string;
  };
  footer: {
    copyrightName: string;
  };
}
