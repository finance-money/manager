import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { appStoreLink } from '../../app-info';
import { Reveal } from '../../directives/reveal';

@Component({
  selector: 'app-header',
  imports: [RouterLink, Reveal],
  templateUrl: './header.html',
})
export class Header {
  private readonly router = inject(Router);

  private readonly onPhilippines = computed(() => {
    const url = this.router.lastSuccessfulNavigation()?.finalUrl?.toString() ?? '/';
    return /^\/ph([/?#]|$)/.test(url);
  });

  /** Features opens the ones on the page being read: pesos stay with pesos. */
  readonly features = computed(() =>
    this.onPhilippines()
      ? { path: '/ph', fragment: 'accounts' }
      : { path: '/', fragment: 'assistant' },
  );

  readonly storeLink = computed(() =>
    appStoreLink(this.onPhilippines() ? 'fimono-ph' : 'fimono-web'),
  );
}
