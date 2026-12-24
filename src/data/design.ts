import type { StaticImageData } from 'next/image';
import byusCover from '@/assets/projects/byus-cover.webp';
import screen00 from '@/assets/projects/byus/00-splash.webp';
import screen01 from '@/assets/projects/byus/01-login.webp';
import screen02 from '@/assets/projects/byus/02-home.webp';
import screen03 from '@/assets/projects/byus/03-search.webp';
import screen04 from '@/assets/projects/byus/04-fare.webp';
import screen05 from '@/assets/projects/byus/05-payment.webp';
import screen06 from '@/assets/projects/byus/06-tracking.webp';
import screen07 from '@/assets/projects/byus/07-history.webp';
import screen08 from '@/assets/projects/byus/08-profile.webp';
import type { ArchitectureNode } from '@/data/portfolio';

export interface DesignScreen {
  index: string;
  title: string;
  caption: string;
  image: StaticImageData;
  alt: string;
}

export interface DesignCaseStudy {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  tools: string[];
  cover: StaticImageData;
  coverAlt: string;
  problem: string;
  roleSummary: string;
  decisions: { title: string; detail: string }[];
  flow: {
    caption: string;
    nodes: ArchitectureNode[];
  };
  screens: DesignScreen[];
  links: {
    figmaDesign: string;
    figmaPrototype: string;
  };
}

export const DESIGN_PROJECTS: DesignCaseStudy[] = [
  {
    slug: 'byus',
    name: 'ByUs',
    tagline:
      'Mobile ride-hailing UI/UX concept and interactive Figma prototype covering 9 end-to-end commuter screens in Bandung.',
    category: 'UI/UX & Prototype',
    year: '2026',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Interactive Prototyping', 'Mobile UI/UX', 'User Flow'],
    cover: byusCover,
    coverAlt:
      'Three key screens from the ByUs mobile app design: fare comparison, home dashboard, and live driver tracking',
    problem:
      'Super-app transportation screens often bury core booking actions under promotions and unrelated services. ByUs explores a focused, ad-free commuter flow specifically for motor (ByUs Ride) and car (ByUs Car) trips around Bandung.',
    roleSummary:
      'Designed the visual identity, 9 mobile screens, reusable card and bottom-navigation patterns, and clickable interactive user flow in Figma.',
    decisions: [
      {
        title: 'Clear two-service home hierarchy',
        detail:
          'Home Dashboard surfaces only destination search, ByUs Ride, ByUs Car, a direct driver CTA, and recent routes so returning commuters can rebook quickly.',
      },
      {
        title: 'Upfront fixed fares before checkout',
        detail:
          'Service comparison pairs distance, ETA, passenger capacity, and fixed rupiah pricing side-by-side before moving to QRIS, E-Wallet, or cash confirmation.',
      },
      {
        title: 'Actionable live-tracking state',
        detail:
          'Combines live ETA pill, driver vehicle identity, pickup notes, payment summary, in-app chat/call, share location, and cancel actions in one bottom sheet.',
      },
    ],
    flow: {
      caption:
        'Interactive Figma prototype flow from onboarding through live tracking and history.',
      nodes: [
        { label: 'Onboarding', sublabel: 'Splash + Phone OTP' },
        { label: 'Discovery', sublabel: 'Home + Route Search' },
        { label: 'Selection', sublabel: 'Ride vs Car + Fare' },
        { label: 'Checkout', sublabel: 'QRIS / E-Wallet / Cash' },
        { label: 'Fulfillment', sublabel: 'Live Tracking + History' },
      ],
    },
    screens: [
      {
        index: '00',
        title: 'Splash Screen',
        caption: 'Brand launch screen with ByUs Ride & Car Bandung positioning and loading bar.',
        image: screen00,
        alt: 'ByUs splash screen showing the white wordmark on a blue-purple gradient',
      },
      {
        index: '01',
        title: 'Login & Register',
        caption:
          'Indonesian +62 phone OTP entry with validation hint and account registration CTA.',
        image: screen01,
        alt: 'ByUs phone number login and registration screen',
      },
      {
        index: '02',
        title: 'Home Dashboard',
        caption: 'Current location header, destination search, Ride/Car cards, and recent routes.',
        image: screen02,
        alt: 'ByUs home dashboard showing ByUs Ride and ByUs Car services and recent trips',
      },
      {
        index: '03',
        title: 'Search & Route Input',
        caption:
          'Map preview with pickup/destination swap button and saved places (Home, Campus, Station).',
        image: screen03,
        alt: 'ByUs route input screen with Bandung map preview and saved location chips',
      },
      {
        index: '04',
        title: 'Service & Fare Detail',
        caption:
          'Route distance, travel duration, and side-by-side comparison of fixed Ride vs Car fares.',
        image: screen04,
        alt: 'ByUs fare comparison screen showing ByUs Ride Rp12.000 and ByUs Car Rp26.000',
      },
      {
        index: '05',
        title: 'Order Confirmation & Payment',
        caption:
          'Route summary, optional pickup notes, and radio selector for QRIS, E-Wallet, or cash.',
        image: screen05,
        alt: 'ByUs checkout screen with QRIS, E-Wallet, and cash payment choices',
      },
      {
        index: '06',
        title: 'Live Tracking',
        caption:
          'Driver arrival ETA, progress indicator, vehicle details, chat/call, share, and cancel.',
        image: screen06,
        alt: 'ByUs live tracking screen showing driver ETA, vehicle plate, and chat input',
      },
      {
        index: '07',
        title: 'Trip History',
        caption:
          'Completed and cancelled tabs with payment status badges, receipt view, and reorder button.',
        image: screen07,
        alt: 'ByUs trip history screen showing completed trips with receipt and reorder buttons',
      },
      {
        index: '08',
        title: 'Profile & Settings',
        caption:
          'User profile, saved addresses, default payment method, notifications, help, and logout.',
        image: screen08,
        alt: 'ByUs user profile and settings screen',
      },
    ],
    links: {
      figmaDesign:
        'https://www.figma.com/design/AYR1KgCDgL6XO66eFsvY5D/ByUs?node-id=0-1&t=OOOKNKkDsyTxDfX9-1',
      figmaPrototype:
        'https://www.figma.com/proto/AYR1KgCDgL6XO66eFsvY5D/ByUs?page-id=0%3A1&node-id=1-141&p=f&viewport=423%2C167%2C0.18&t=xJGgsbeDhj9pe5Sv-1&scaling=contain&content-scaling=responsive&starting-point-node-id=61%3A282',
    },
  },
];
