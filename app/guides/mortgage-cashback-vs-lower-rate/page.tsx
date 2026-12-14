import type { Metadata } from 'next';
import Link from 'next/link';

const TITLE = 'Mortgage cashback vs a lower rate: which is cheaper? | MortWise';
const DESCRIPTION =
  'A 2% cashback looks like free money. Compare it with a lower rate over your fixed period, with a worked example and a break-even rule you can run in MortWise.';
const CANONICAL = '/guides/mortgage-cashback-vs-lower-rate';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'mortgage cashback vs lower rate Ireland',
    'is mortgage cashback worth it',
    'mortgage cashback Ireland',
    'cashback mortgage calculator',
    'mortgage break-even cashback',
  ],
  alternates: {
    canonical: CANONICAL,
  },
  openGraph: {
    type: 'article',
    url: CANONICAL,
    title: TITLE,
    description: DESCRIPTION,
    publishedTime: '2026-12-14',
    images: [{ url: '/Logo_512.png', width: 512, height: 512, alt: 'MortWise' }],
  },
  twitter: {
    card: 'summary',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/Logo_512.png'],
  },
};

const FAQS = [
  {
    question: 'Is mortgage cashback free money?',
    answer:
      "No. Cashback offers usually come with a higher rate than the same lender's non-cashback rate. You are trading a higher rate for cash upfront. Whether that trade is worth it depends on the size of the rate gap and how long you keep the loan.",
  },
  {
    question: 'Can cashback count towards my deposit?',
    answer:
      'Generally no. Cashback is paid after drawdown, so you still need your full deposit and buying costs upfront.',
  },
  {
    question: 'What happens if I switch lender before the fixed period ends?',
    answer:
      'Check your loan offer. Breaking a fixed rate early can trigger a breakage fee, and any later cashback payment may be lost if its conditions are no longer met. Get the figures from your lender in writing.',
  },
  {
    question: 'Should I compare over the full term or the fixed period?',
    answer:
      'Use the period you realistically expect to keep this loan at this rate. Comparing over 30 years assumes you never switch or refix, which overstates the cost of the higher rate. Comparing over too short a period flatters the cashback.',
  },
];

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

const H2 = 'text-xl sm:text-2xl font-bold text-[#2a2520] mt-10 mb-3';
const P = 'text-base text-[#2a2520]/90 leading-relaxed mb-4';
const LIST = 'list-decimal pl-6 space-y-2 text-base text-[#2a2520]/90 leading-relaxed mb-4';
const LINK = 'text-[#4a7c96] underline hover:text-[#3a6a82]';

export default function MortgageCashbackVsLowerRatePage() {
  return (
    <div className="min-h-screen bg-[#f5f3ef] text-[#2a2520]">
      <nav className="border-b border-[#e8e3dc] bg-[#f5f3ef]/95 px-6 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <Link href="/" className="font-bold text-[#2a2520] hover:text-[#4a7c96]">
            MortWise
          </Link>
          <Link
            href="/calculator"
            className="px-4 py-2 bg-[#4a7c96] hover:bg-[#3a6a82] text-white text-sm font-semibold rounded-lg transition-colors"
          >
            Open the calculator
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-10 sm:py-14">
        <article>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-6">
            Mortgage cashback vs a lower rate: which is cheaper?
          </h1>

          <h2 className={H2}>The 30-second answer</h2>
          <p className={P}>
            Compare both offers over the period you will actually keep the loan, not over the full
            term. Add up the interest you would pay on each offer over that period, then subtract
            the cashback. Whichever net figure is lower wins. As a rough rule on a five-year
            horizon, 2% cashback roughly offsets a rate about 0.4 percentage points higher. A
            bigger rate gap than that, and the lower rate usually wins. A smaller gap, and the
            cashback usually wins. The example below shows how close it can be.
          </p>

          <h2 className={H2}>A worked example</h2>
          <p className={P}>
            Illustrative example only, not a lender quote: you borrow €300,000 over 30 years and
            compare two five-year fixed offers.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-base text-[#2a2520]/90 leading-relaxed mb-4">
            <li>Offer A: 3.65% fixed with 2% cashback (€6,000 after drawdown).</li>
            <li>Offer B: 3.25% fixed with no cashback.</li>
          </ul>

          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse bg-white border border-[#e8e3dc] rounded-xl text-sm sm:text-base">
              <thead>
                <tr className="border-b border-[#e8e3dc] text-left">
                  <th className="p-3 font-semibold">Over the first 5 years</th>
                  <th className="p-3 font-semibold">Offer A: 3.65% + €6,000 cashback</th>
                  <th className="p-3 font-semibold">Offer B: 3.25%, no cashback</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8e3dc]">
                  <td className="p-3">Monthly repayment</td>
                  <td className="p-3">€1,372</td>
                  <td className="p-3">€1,306</td>
                </tr>
                <tr className="border-b border-[#e8e3dc]">
                  <td className="p-3">Interest paid in 5 years</td>
                  <td className="p-3">€52,122</td>
                  <td className="p-3">€46,257</td>
                </tr>
                <tr className="border-b border-[#e8e3dc]">
                  <td className="p-3">Less cashback</td>
                  <td className="p-3">-€6,000</td>
                  <td className="p-3">€0</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">Net cost over 5 years</td>
                  <td className="p-3 font-semibold">€46,122</td>
                  <td className="p-3 font-semibold">€46,257</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className={P}>
            The cashback offer comes out ahead by about €135 over five years. That is effectively
            a tie, which is the point: at a 0.40 point rate gap, 2% cashback and the lower rate
            cost about the same. Move the gap and the answer flips:
          </p>
          <ol className={LIST}>
            <li>
              Gap of 0.25 points (3.50% with cashback vs 3.25% without): cashback ahead by about
              €2,338 over five years.
            </li>
            <li>
              Gap of 0.50 points (3.75% with cashback vs 3.25% without): lower rate ahead by about
              €1,336 over five years.
            </li>
          </ol>
          <p className={P}>
            Why interest, not repayments? Part of each repayment clears your loan, and that money
            is still yours. Interest is the true cost of borrowing, so it is the right figure to
            compare. Note that the higher-rate loan also clears slightly less of the balance in
            five years (€269,779 still owed vs €267,920); the interest comparison already captures
            that.
          </p>

          <h2 className={H2}>The break-even rule</h2>
          <ol className={LIST}>
            <li>
              Pick your horizon: how long until you expect to switch, refix, sell or repay. The
              shorter the horizon, the more cashback is worth, because the higher rate has less
              time to bite. Over three years, 2% cashback offsets a gap of roughly 0.65 points.
              Over seven years, only about 0.30 points.
            </li>
            <li>Compare interest over that horizon, minus cashback, for each offer.</li>
            <li>
              Add any fees that differ between the offers, such as arrangement or valuation fees,
              and any legal costs if you are switching.
            </li>
            <li>
              Check the conditions before you count the cash. Some offers pay a second amount years
              later only if the loan is still with the lender, payments are up to date and you
              still live in the home. Count that second payment only if you are confident you will
              meet the conditions.
            </li>
            <li>
              Check what leaving early costs. Cashback usually comes with a fixed rate, and
              breaking a fixed rate early can carry a breakage fee. Ask the lender for the figure
              in writing before you decide.
            </li>
          </ol>

          <h2 className={H2}>When cashback tends to win</h2>
          <ol className={LIST}>
            <li>
              You will switch or refix at the end of a short fixed period, and you actually do it.
            </li>
            <li>The rate gap is small, around 0.25 points or less on a five-year horizon.</li>
            <li>
              The cash covers real upfront costs, such as legal fees, valuation or furnishing,
              that you would otherwise put on more expensive credit.
            </li>
          </ol>

          <h2 className={H2}>When the lower rate tends to win</h2>
          <ol className={LIST}>
            <li>
              You are likely to stay on the loan well past the fixed period without switching. The
              higher rate keeps costing you every month, while the cashback is spent once.
            </li>
            <li>The rate gap is 0.50 points or more.</li>
            <li>
              The cashback has conditions you may not meet, such as a second payment at year five.
            </li>
          </ol>

          <h2 className={H2}>Run your own numbers</h2>
          <p className={P}>
            MortWise compares up to four mortgage scenarios side by side, including cashback and
            clawback break-even analysis, so you can enter both offers and see the net cost over
            your own horizon rather than relying on a rule of thumb.
          </p>
          <p className={P}>
            <a
              href="https://mortwise.netlify.app/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#4a7c96] hover:bg-[#3a6a82] text-white font-bold rounded-xl transition-colors"
            >
              Try MortWise
            </a>
          </p>
          <p className={P}>Related reading:</p>
          <ol className={LIST}>
            <li>
              <a href="https://asadov-stack.netlify.app/guides/mortgage-overpayment/" className={LINK}>
                Mortgage overpayment: how much interest you actually save
              </a>
            </li>
            <li>
              <a href="https://asadov-stack.netlify.app/" className={LINK}>
                Asadov Stack tools for financial decisions
              </a>
            </li>
          </ol>

          <h2 className={H2}>Common questions</h2>
          {FAQS.map((faq) => (
            <div key={faq.question}>
              <h3 className="text-base sm:text-lg font-bold text-[#2a2520] mt-6 mb-2">
                {faq.question}
              </h3>
              <p className={P}>{faq.answer}</p>
            </div>
          ))}

          <p className="text-sm text-[#6b7a8a] italic leading-relaxed mt-10">
            This guide is general information, not financial advice. Figures are calculated
            illustrations assuming monthly interest, no fees and rates held for the full five
            years. Your loan offer terms control what you pay and what you receive.
          </p>

          <h2 className={H2}>Sources and assumptions</h2>
          <p className={P}>Checked 14 December 2026.</p>
          <ol className={LIST}>
            <li>
              <a
                href="https://personalbanking.bankofireland.com/borrow/mortgages/offers/cashback/"
                className={LINK}
              >
                Bank of Ireland cashback terms
              </a>{' '}
              (2% after drawdown, further 1% at year five subject to conditions, fixed rates only).
            </li>
            <li>
              <a href="https://www.ptsb.ie/mortgages/switcher-mortgage/" className={LINK}>
                PTSB switcher cashback offer
              </a>{' '}
              (2% at drawdown, terms apply).
            </li>
            <li>Example rates are illustrative and are not offers from any lender.</li>
          </ol>
        </article>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
    </div>
  );
}
