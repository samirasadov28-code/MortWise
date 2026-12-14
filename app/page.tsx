'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { ComponentType, SVGProps } from 'react';
import Disclaimer from '@/components/shared/Disclaimer';
import MarketsCarousel, { type MarketsCarouselItem } from '@/components/shared/MarketsCarousel';
import LanguagePicker from '@/components/shared/LanguagePicker';
import AffordabilityCalculator from '@/components/shared/AffordabilityCalculator';
import {
  HouseCoinsIcon,
  HouseChartIcon,
  HouseGlobeIcon,
  HouseSkyline,
} from '@/components/shared/HouseIcons';
import { useTranslation } from '@/lib/i18n/I18nProvider';

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How much can I borrow for a mortgage?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most lenders allow you to borrow 3.5–5× your annual income. MortWise calculates your maximum borrowing power based on your income, deposit, and the lending rules of your chosen market (50+ countries supported).',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between a fixed and variable rate mortgage?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A fixed-rate mortgage locks in your interest rate for a set period, giving predictable repayments. A variable (tracker) rate moves with the market rate, which can mean lower payments when rates fall but higher payments when they rise. MortWise lets you compare both side-by-side.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is LTV and why does it matter?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'LTV (Loan-to-Value) is the percentage of the property price you are borrowing. A lower LTV means a larger deposit and usually unlocks better interest rates. MortWise displays your LTV band and shows how changing your deposit affects the rate you can access.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a mortgage stress test?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A stress test shows how your monthly repayment would change if interest rates rise — typically by +1%, +2%, or +3%. MortWise\'s full analysis includes a rate-rise stress test so you can check affordability before rates increase.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do overpayments reduce my mortgage?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Making lump-sum or regular overpayments reduces your outstanding balance faster, cutting the total interest you pay and shortening your term. MortWise\'s overpayment simulator shows exactly how much you save in interest and months.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does MortWise support mortgages outside Ireland and the UK?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. MortWise supports mortgage calculations across 50+ markets including Germany, France, Spain, UAE, Australia, Canada, the US, and many more, each with country-specific stamp duty rules, lending limits, and government scheme eligibility.',
      },
    },
  ],
};

const FREE_FEATURES = [
  'Monthly repayment estimate',
  'Total interest & total cost over life of loan',
  'Annual cost (12-month outlook)',
  'Rate structure selection (fixed / variable / split)',
  'Stamp duty calculation',
  'Government scheme eligibility & picker',
  'LTV band analysis',
  'Affordability check vs lender income limits',
];

const PAID_FEATURES = [
  'Everything in Free',
  'Side-by-side comparison of up to 4 scenarios',
  'Rate-rise stress test (+0.5% to +3.0%)',
  'Overpayment simulator with term savings',
  'Cashback & clawback break-even analysis',
  'Interest holiday / payment pause impact',
  'Balance chart over time',
  'Principal vs interest breakdown chart',
  'IRR and money multiple (investor view)',
  'Exit equity analysis at any year',
  'AI-generated market rate cards',
  'Interactive sensitivity sliders (rate, forward rate, term, deposit, cashback, holiday — combined live)',
  'Cross-market comparison: fixed cash invested, market-average rate, selectable comparison currency',
  'Buy-to-let analysis: IRR, cash yield, payback period and country-specific risk notes',
  'Foreign-currency mortgage analysis with FX-stress scenarios',
  'New-build vs secondary-market tax differentiation',
  'Full-sheet PDF export with sticky always-accessible button',
];

const MARKETS_LIST: MarketsCarouselItem[] = [
  // Europe — West & North
  { code: 'IE', name: 'Ireland', available: true },
  { code: 'UK', name: 'United Kingdom', available: true },
  { code: 'DE', name: 'Germany', available: true },
  { code: 'FR', name: 'France', available: true },
  { code: 'NL', name: 'Netherlands', available: true },
  { code: 'BE', name: 'Belgium', available: true },
  { code: 'LU', name: 'Luxembourg', available: true },
  { code: 'AT', name: 'Austria', available: true },
  { code: 'CH', name: 'Switzerland', available: true },
  { code: 'ES', name: 'Spain', available: true },
  { code: 'PT', name: 'Portugal', available: true },
  { code: 'IT', name: 'Italy', available: true },
  { code: 'GR', name: 'Greece', available: true },
  { code: 'CY', name: 'Cyprus', available: true },
  { code: 'SE', name: 'Sweden', available: true },
  { code: 'NO', name: 'Norway', available: true },
  { code: 'DK', name: 'Denmark', available: true },
  { code: 'FI', name: 'Finland', available: true },
  { code: 'IS', name: 'Iceland', available: true },
  // Europe — Central & East
  { code: 'PL', name: 'Poland', available: true },
  { code: 'CZ', name: 'Czech Rep.', available: true },
  { code: 'HU', name: 'Hungary', available: true },
  { code: 'RO', name: 'Romania', available: true },
  { code: 'EE', name: 'Estonia', available: true },
  { code: 'UA', name: 'Ukraine', available: true },
  { code: 'TR', name: 'Turkey', available: true },
  // Americas
  { code: 'US', name: 'United States', available: true },
  { code: 'CA', name: 'Canada', available: true },
  { code: 'MX', name: 'Mexico', available: true },
  { code: 'BR', name: 'Brazil', available: true },
  { code: 'AR', name: 'Argentina', available: true },
  { code: 'CL', name: 'Chile', available: true },
  // Asia & Pacific
  { code: 'CN', name: 'China', available: true },
  { code: 'HK', name: 'Hong Kong', available: true },
  { code: 'TW', name: 'Taiwan', available: true },
  { code: 'JP', name: 'Japan', available: true },
  { code: 'KR', name: 'South Korea', available: true },
  { code: 'SG', name: 'Singapore', available: true },
  { code: 'MY', name: 'Malaysia', available: true },
  { code: 'TH', name: 'Thailand', available: true },
  { code: 'PH', name: 'Philippines', available: true },
  { code: 'ID', name: 'Indonesia', available: true },
  { code: 'VN', name: 'Vietnam', available: true },
  { code: 'IN', name: 'India', available: true },
  { code: 'AU', name: 'Australia', available: true },
  { code: 'NZ', name: 'New Zealand', available: true },
  // Middle East
  { code: 'UAE', name: 'UAE', available: true },
  { code: 'SA', name: 'Saudi Arabia', available: true },
  { code: 'QA', name: 'Qatar', available: true },
  { code: 'KW', name: 'Kuwait', available: true },
  { code: 'IL', name: 'Israel', available: true },
  // Africa
  { code: 'ZA', name: 'South Africa', available: true },
];

export default function LandingPage() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-[#f5f3ef] text-[#2a2520]">
      {/* Nav — frozen on top, always visible */}
      <nav className="sticky top-0 z-40 border-b border-[#e8e3dc] bg-[#f5f3ef]/95 backdrop-blur-sm px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Image src="/Logo_192.png" alt="MortWise" width={56} height={56} className="rounded-xl" />
            <span className="text-base sm:text-lg font-bold text-[#2a2520]">{t('brand.name')}</span>
          </div>
          <div className="flex items-center gap-2">
            <LanguagePicker compact />
            <Link
              href="/calculator"
              className="px-4 py-2 bg-[#4a7c96] hover:bg-[#3a6a82] text-white text-sm font-semibold rounded-lg transition-colors"
            >
              {t('nav.startFree')}
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-10 sm:py-20 text-center">
        <div className="flex justify-center mb-5 sm:mb-6">
          <Image src="/Logo_512.png" alt="MortWise" width={80} height={80} className="rounded-2xl shadow-md sm:w-24 sm:h-24" />
        </div>
        <div className="flex justify-center mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4a7c96]/10 border border-[#4a7c96]/30 text-[#4a7c96] text-xs sm:text-sm font-semibold">
            <span aria-hidden>✨</span>
            {t('landing.aiBadge')}
          </span>
        </div>
        <h1 className="text-2xl sm:text-5xl font-bold text-[#2a2520] mb-4 sm:mb-5 leading-tight">
          {t('landing.heroTitle')}{' '}
          <span className="text-[#4a7c96]">{t('landing.heroTitleAccent')}</span>
        </h1>
        <p className="text-sm sm:text-xl text-[#6b7a8a] mb-7 sm:mb-10 max-w-2xl mx-auto">
          {t('landing.heroSubtitle')}
        </p>
        <Link
          href="/calculator"
          className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-[#4a7c96] hover:bg-[#3a6a82] text-white font-bold text-base sm:text-lg rounded-xl transition-colors shadow-lg"
        >
          {t('landing.heroCta')}
        </Link>
      </section>

      {/* House skyline divider */}
      <div className="max-w-5xl mx-auto px-6">
        <HouseSkyline className="w-full h-20 sm:h-28" />
      </div>

      {/* Value props */}
      <section className="max-w-5xl mx-auto px-6 pt-8 sm:pt-10 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <ValueProp
            Icon={HouseCoinsIcon}
            title={t('landing.valueProp1Title')}
            description={t('landing.valueProp1Desc')}
          />
          <ValueProp
            Icon={HouseChartIcon}
            title={t('landing.valueProp2Title')}
            description={t('landing.valueProp2Desc')}
          />
          <ValueProp
            Icon={HouseGlobeIcon}
            title={t('landing.valueProp3Title')}
            description={t('landing.valueProp3DescTpl', { count: MARKETS_LIST.length })}
          />
        </div>
      </section>

      {/* Affordability calculator — quick answer before users commit to the wizard */}
      <section className="max-w-3xl mx-auto px-6 pb-12 sm:pb-16">
        <h2 className="text-xl sm:text-2xl font-bold text-[#2a2520] text-center mb-2">
          {t('aff.sectionTitle')}
        </h2>
        <p className="text-xs sm:text-sm text-[#6b7a8a] text-center mb-5 sm:mb-6 max-w-2xl mx-auto">
          {t('aff.sectionSubtitle')}
        </p>
        <AffordabilityCalculator />
      </section>

      {/* Free vs Paid */}
      <section className="max-w-5xl mx-auto px-6 pb-12 sm:pb-16">
        <h2 className="text-xl sm:text-2xl font-bold text-[#2a2520] text-center mb-6 sm:mb-8">{t('landing.freeVsFull')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-white border border-[#e8e3dc] rounded-xl p-5 sm:p-6">
            <div className="mb-4">
              <h3 className="text-base sm:text-lg font-bold text-[#2a2520]">{t('landing.free')}</h3>
              <p className="text-xl sm:text-2xl font-bold text-[#2a2520] mt-1">
                €0 <span className="text-sm font-normal text-[#6b7a8a]">{t('landing.perMonth')}</span>
              </p>
            </div>
            <ul className="space-y-2 mb-6">
              {FREE_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[#6b7a8a]">
                  <span className="text-[#4a7c96] mt-0.5 flex-shrink-0">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/calculator"
              className="block text-center py-3 border border-[#e8e3dc] hover:border-[#4a7c96] rounded-lg text-[#6b7a8a] hover:text-[#4a7c96] text-sm font-medium transition-colors"
            >
              {t('landing.heroCta')}
            </Link>
          </div>

          <div className="bg-white border border-[#4a7c96]/40 rounded-xl p-5 sm:p-6">
            <div className="mb-4">
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-[#2a2520]">{t('landing.full')}</h3>
                <span className="text-xs px-2 py-0.5 bg-[#4a7c96]/20 text-[#4a7c96] rounded-full font-medium">{t('landing.bestValue')}</span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-[#2a2520] mt-1">
                €4.99 <span className="text-sm font-normal text-[#6b7a8a]">{t('landing.per30Days')}</span>
              </p>
            </div>
            <ul className="space-y-2 mb-6">
              {PAID_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[#6b7a8a]">
                  <span className="text-[#4a7c96] mt-0.5 flex-shrink-0">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/calculator"
              className="block text-center py-3 bg-[#4a7c96] hover:bg-[#3a6a82] rounded-lg text-white text-sm font-semibold transition-colors"
            >
              {t('landing.fullCta')}
            </Link>
          </div>
        </div>
      </section>

      {/* Markets */}
      <section className="max-w-5xl mx-auto px-6 pb-12 sm:pb-16">
        <h2 className="text-lg sm:text-xl font-bold text-[#2a2520] text-center mb-2">
          {t('landing.availableMarkets')} <span className="text-[#4a7c96]">({MARKETS_LIST.length})</span>
        </h2>
        <p className="text-xs sm:text-sm text-[#6b7a8a] text-center mb-5 sm:mb-6">
          {t('landing.marketsHint')}
        </p>
        <MarketsCarousel markets={MARKETS_LIST} />
      </section>

      {/* Guides */}
      <section className="max-w-5xl mx-auto px-6 pb-12 sm:pb-16">
        <h2 className="text-xl sm:text-2xl font-bold text-[#2a2520] text-center mb-6 sm:mb-8">Mortgage guides</h2>
        <div className="bg-white border border-[#e8e3dc] rounded-xl p-5 sm:p-6 text-center">
          <Link
            href="/guides/mortgage-cashback-vs-lower-rate"
            className="text-base sm:text-lg font-semibold text-[#4a7c96] hover:text-[#3a6a82] underline"
          >
            Mortgage cashback vs a lower rate: which is cheaper?
          </Link>
          <p className="text-sm text-[#6b7a8a] mt-2">
            A worked example and break-even rule for comparing 2% cashback with a lower fixed rate in Ireland.
          </p>
        </div>
      </section>

      {/* ModeLoop other products — prominent bottom CTA */}
      <section className="border-t border-[#e8e3dc] bg-white py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-6 flex flex-col items-center gap-4 text-center">
          <p className="text-xs font-semibold text-[#6b7a8a] uppercase tracking-widest">From the same team</p>
          <a
            href="https://asadov-stack.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl border-2 border-[#e8e3dc] bg-[#f5f3ef] hover:border-amber-400 hover:bg-amber-50 hover:shadow-lg transition-all shadow-sm group"
          >
            <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-white text-[11px] font-bold tracking-widest uppercase leading-none">
              MODELOOP
            </span>
            <span className="text-base font-semibold text-[#2a2520] group-hover:text-amber-700 transition-colors">
              Explore our other products
            </span>
            <span className="text-[#6b7a8a] group-hover:text-amber-600 transition-colors text-lg">→</span>
          </a>
        </div>
      </section>

      <Disclaimer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
    </div>
  );
}

function ValueProp({
  Icon,
  title,
  description,
}: {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white border border-[#e8e3dc] rounded-xl p-4 sm:p-5">
      <div className="w-10 h-10 sm:w-12 sm:h-12 mb-3 text-[#4a7c96]">
        <Icon className="w-full h-full" />
      </div>
      <h3 className="font-bold text-[#2a2520] mb-2 text-sm sm:text-base">{title}</h3>
      <p className="text-xs sm:text-sm text-[#6b7a8a] leading-relaxed">{description}</p>
    </div>
  );
}
