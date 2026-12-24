import { Component, inject } from '@angular/core';
import { APP, appStoreLink } from '../../app-info';
import { Reveal } from '../../directives/reveal';
import { Seo } from '../../services/seo';

/** The home page for the Philippines: pesos, local accounts and MP2. */
@Component({
  selector: 'app-philippines',
  imports: [Reveal],
  templateUrl: './philippines.html',
})
export class Philippines {
  readonly app = APP;
  readonly storeLink = appStoreLink('fimono-ph');

  readonly facts = ['No ads', 'No bank login', 'Data stays on your iPhone', 'Free to start'];

  readonly features = [
    {
      id: 'accounts',
      eyebrow: 'Accounts',
      title: 'All your accounts together',
      body: 'Add GCash, Maya, BDO, BPI, GoTyme, and more, and see what you have and what you owe.',
      screen: 'ph-accounts',
      alt: 'Accounts screen with a BPI credit card, GCash, cash, Wise and BDO payroll in pesos',
    },
    {
      id: 'log',
      eyebrow: 'Quick log',
      title: 'Log it in seconds',
      body: '₱150 at Jollibee, paid with GCash. Pick a category and you’re done.',
      screen: 'ph-add-expense',
      alt: 'Add Transaction screen with ₱150 at Jollibee paid with GCash',
    },
    {
      id: 'budgets',
      eyebrow: 'Budgets',
      title: 'Know what’s left before you spend it',
      body: 'Set a limit for each category and see how much you have left this month.',
      screen: 'ph-budget',
      alt: 'Budget screen with ₱25,467 remaining and a limit for each category',
    },
    {
      id: 'mp2',
      eyebrow: 'Savings',
      title: 'Every year’s MP2 in one group',
      body: 'Keep a separate account for each year and see the combined total.',
      screen: 'ph-mp2',
      alt: 'Savings accounts with MP2 2023, 2024 and 2025 grouped under one ₱185,000 total',
    },
    {
      id: 'spending',
      eyebrow: 'Where it went',
      title: 'See where your sweldo went',
      body: 'Know which categories take the most each month.',
      screen: 'ph-categories',
      alt: 'Where It Went chart with ₱68,033 spent across housing, gifts, groceries and more',
    },
    {
      id: 'trips',
      eyebrow: 'Trips',
      title: 'Give every trip its own budget',
      body: 'Plan Boracay with the barkada, track what you spend each day, and see if you stayed under budget.',
      screen: 'ph-trip',
      alt: 'Boracay trip that finished ₱6,530 under its ₱38,000 budget',
    },
  ];

  readonly faqs = [
    {
      q: 'Does it connect to GCash or my bank?',
      a: 'No. You add transactions yourself, so Fimono never asks for your login.',
    },
    {
      q: 'Is it free?',
      a: 'Yes, for up to 5 accounts. Fimono Plus adds unlimited accounts and iCloud Sync.',
    },
    {
      q: 'Can I track MP2?',
      a: 'Yes. Add one account for each year and group them. Each year counts as one account.',
    },
    {
      q: 'Is it on Android?',
      a: 'Not yet. It’s for iPhone and iPad.',
    },
  ];

  constructor() {
    const seo = inject(Seo);
    seo.update({
      title: `Expense Tracker for the Philippines | ${APP.shortName}`,
      description:
        'Track GCash, bank, cash, and credit card spending in pesos on iPhone. Budgets, bills, and MP2 savings in one app. No bank login, no ads.',
      path: 'ph',
    });
    seo.setJsonLd([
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
