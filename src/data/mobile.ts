import type { StaticImageData } from 'next/image';
import fitcastCover from '@/assets/projects/fitcast/cover.webp';
import fitcastWardrobeBanner from '@/assets/projects/fitcast/banner-wardrobe.webp';
import screenWeather from '@/assets/projects/fitcast/01-weather-outfit.webp';
import screenLaundry from '@/assets/projects/fitcast/02-laundry-tracker.webp';
import screenWardrobe from '@/assets/projects/fitcast/03-ai-wardrobe.webp';
import screenStudio from '@/assets/projects/fitcast/04-mix-match.webp';
import type { ArchitectureNode } from '@/data/portfolio';

export interface MobileScreen {
  index: string;
  title: string;
  caption: string;
  image: StaticImageData;
  alt: string;
}

export interface MobileAppCaseStudy {
  slug: string;
  name: string;
  subtitle: string;
  tagline: string;
  platform: string;
  status: string;
  packageId: string;
  year: string;
  role: string;
  stack: string[];
  cover: StaticImageData;
  coverAlt: string;
  secondaryBanner: StaticImageData;
  secondaryBannerAlt: string;
  problem: string;
  highlights: { title: string; detail: string }[];
  flow: {
    caption: string;
    nodes: ArchitectureNode[];
  };
  screens: MobileScreen[];
  playStoreUrl: string;
}

export const MOBILE_APPS: MobileAppCaseStudy[] = [
  {
    slug: 'fitcast',
    name: 'FitCast - Weather Outfit AI',
    subtitle: 'FitCast · CuacaGaya',
    tagline:
      'Published Android app matching daily outfit recommendations to live local weather, complete with ML Kit auto-cut digital wardrobe, wear-limit laundry tracker, and Mix & Match Studio.',
    platform: 'Android · Google Play',
    status: 'Published on Google Play',
    packageId: 'app.project.kelompokgaul',
    year: '2026',
    role: 'Android Developer',
    stack: ['Android', 'Google ML Kit', 'Weather Outfit AI', 'Digital Wardrobe'],
    cover: fitcastCover,
    coverAlt:
      'FitCast Weather Outfit AI and Mix & Match Studio preview banner showing two Android screens',
    secondaryBanner: fitcastWardrobeBanner,
    secondaryBannerAlt:
      'FitCast AI Auto-Cut Digital Wardrobe and Laundry Tracker preview banner showing two Android screens',
    problem:
      'Deciding what to wear for changing tropical weather while keeping track of which clothes are clean vs due for laundry usually splits across weather apps, camera rolls, and guesswork. FitCast brings local weather context, wardrobe cataloging, outfit pairing, and wash limits into a single mobile flow.',
    highlights: [
      {
        title: 'Weather-matched daily recommendations',
        detail:
          'Pairs outer, top, and bottom garments to live local conditions (e.g. Bandung, 24 C, light rain) with quick style filters for Casual, Formal, and Sport.',
      },
      {
        title: 'AI Digital Wardrobe (ML Kit Auto-Cut)',
        detail:
          'Captures garment photos with automatic background removal and color detection via Google ML Kit, tagged with category filters, wear counts, and clean/laundry badges.',
      },
      {
        title: 'Wear-limit Laundry Tracker',
        detail:
          'Tracks garment usage limits, prioritizes overdue items in a wash queue, displays eco wash cycle estimates (water volume and spin time), and supports one-tap wash completion.',
      },
      {
        title: 'Mix & Match Studio',
        detail:
          'Interactive layered flat-lay lookbook with item locking, shuffle controls, favorites, weather edition labels, and multi-combination preview.',
      },
    ],
    flow: {
      caption: 'Core daily loop connecting wardrobe ingestion, weather context, and laundry sync.',
      nodes: [
        { label: 'Snap Garment', sublabel: 'ML Kit Auto-Cut' },
        { label: 'Digital Wardrobe', sublabel: 'Categories + Wear Limits' },
        { label: 'Local Weather', sublabel: 'Temp + Rain Context' },
        { label: 'Outfit & Studio', sublabel: 'Pair, Lock & Shuffle' },
        { label: 'Laundry Tracker', sublabel: 'Queue & Wash Sync' },
      ],
    },
    screens: [
      {
        index: '01',
        title: 'Weather Outfit AI',
        caption:
          'Daily recommendations matched to local weather with wardrobe totals (total, ready, laundry) and style chips.',
        image: screenWeather,
        alt: 'FitCast home screen showing daily outfit recommendation matched to 24 C Bandung rain weather',
      },
      {
        index: '02',
        title: 'Laundry Tracker',
        caption:
          'Wash queue for garments hitting wear limits, eco wash cycle estimates, priority filters, and one-tap completion.',
        image: screenLaundry,
        alt: 'FitCast laundry tracker screen showing wash queue and eco water and spin time estimates',
      },
      {
        index: '03',
        title: 'AI Digital Wardrobe',
        caption:
          'Searchable studio garment catalog powered by ML Kit Auto-Cut background removal and color detection.',
        image: screenWardrobe,
        alt: 'FitCast digital wardrobe screen showing ML Kit Auto-Cut banner and clean/laundry garment cards',
      },
      {
        index: '04',
        title: 'Mix & Match Studio',
        caption:
          'Layered flat-lay outfit editor with lock, shuffle, favorite, and weather-themed combination preview.',
        image: screenStudio,
        alt: 'FitCast Mix and Match Studio screen showing layered rainy-day outfit with lock and shuffle controls',
      },
    ],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=app.project.kelompokgaul',
  },
];
