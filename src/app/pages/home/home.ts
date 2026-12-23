import { Component, inject } from '@angular/core';
import { APP } from '../../app-info';
import { Reveal } from '../../directives/reveal';
import { Seo, SITE_URL } from '../../services/seo';

interface Feature {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  screen: string;
  alt: string;
}

interface Faq {
  q: string;
  a: string;
}

@Component({
  selector: 'app-home',
  imports: [Reveal],
  templateUrl: './home.html',
})
export class Home {
  readonly app = APP;

  readonly facts = ['No ads', 'No bank login', 'Data stays on your iPhone', 'Free to start'];

  readonly features: Feature[] = [
    {
      id: 'assistant',
      eyebrow: 'Quick log',
      title: 'Type it like a text. Done.',
      body: 'Type “coffee 60 Visa, taxi 120” and the Assistant drafts each transaction for you to check and add.',
      points: ['Runs on your device with Apple Intelligence', 'Picks category and account for you', 'Or log manually in a few taps'],
      screen: 'assistant',
      alt: 'Assistant screen with example messages such as coffee 60 Visa, taxi 120',
    },
    {
      id: 'budgets',
      eyebrow: 'Budgets',
      title: 'Know what’s left before you spend it',
      body: 'Set a limit per category and see how much room you have for the rest of the month.',
      points: ['Per-category limits', 'Move budget between categories', 'Days left and percent used'],
      screen: 'budget',
      alt: 'Budget screen for December 2026 with $462 remaining and per-category limits',
    },
    {
      id: 'accounts',
      eyebrow: 'Accounts',
      title: 'Cards, cash, and checking together',
      body: 'Track credit cards with due dates and limits next to your cash, wallets, and bank accounts.',
      points: ['Card due-date reminders', 'Credit limit used', 'Multiple currencies'],
      screen: 'accounts',
      alt: 'Accounts screen with credit cards, Venmo, cash and checking balances',
    },
    {
      id: 'insights',
      eyebrow: 'Where it went',
      title: 'See where your money goes',
      body: 'A calendar marks every day you spent, with the transactions right below, so patterns are easy to spot.',
      points: ['Month calendar and list views', 'Spending by category', 'Search every transaction'],
      screen: 'calendar',
      alt: 'Transactions calendar for December 2026 with the day’s transactions listed below',
    },
    {
      id: 'trips',
      eyebrow: 'Trips & more',
      title: 'Give every trip its own budget',
      body: 'Count down to the trip, set a budget per category, and keep goals, recurring bills, and warranties in the same app.',
      points: ['Trip countdown and budget', 'Savings goals', 'Recurring bills and warranty tracking'],
      screen: 'trip',
      alt: 'Japan 2027 trip, 427 days to go, with a $6,500 budget',
    },
  ];

  readonly faqs: Faq[] = [
    {
      q: 'Is Finance free?',
      a: 'Yes. Budgets, goals, trips, recurring bills, and up to 5 accounts are free. Finance Plus adds iCloud Sync and unlimited accounts.',
    },
    {
      q: 'Do I need to connect my bank?',
      a: 'No. You log transactions yourself or with the Assistant. Finance never asks for bank logins.',
    },
    {
      q: 'Where is my data stored?',
      a: 'On your device. If you turn on iCloud Sync, it syncs through your own iCloud account. There are no ads and no third-party analytics.',
    },
    {
      q: 'Does it work on iPad?',
      a: 'Yes. Finance runs on iPhone and iPad, and Finance Plus keeps them in sync.',
    },
    {
      q: 'Can I export my data?',
      a: 'Yes. Export transactions to CSV, or make a full backup you can restore later.',
    },
  ];

  constructor() {
    const seo = inject(Seo);
    seo.update({
      title: `${APP.name} | Budget & Expense Tracker for iPhone`,
      description:
        'Track spending, budgets, and net worth on iPhone. Log expenses by typing a sentence. No bank login, no ads, and your data stays on your device.',
      path: '',
    });
    seo.setJsonLd([
      {
        '@context': 'https://schema.org',
        '@type': 'MobileApplication',
        name: APP.name,
        operatingSystem: 'iOS',
        applicationCategory: 'FinanceApplication',
        url: `${SITE_URL}/`,
        downloadUrl: APP.appStoreUrl,
        image: `${SITE_URL}/app-icon.webp`,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: this.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ]);
  }
}
