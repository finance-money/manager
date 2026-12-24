import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Reveal } from '../../directives/reveal';

@Component({
  selector: 'app-header',
  imports: [RouterLink, Reveal],
  templateUrl: './header.html',
})
export class Header {
  private readonly router = inject(Router);

  /** Features opens the ones on the page being read: pesos stay with pesos. */
  readonly features = computed(() => {
    const url = this.router.lastSuccessfulNavigation()?.finalUrl?.toString() ?? '/';
    return /^\/ph([/?#]|$)/.test(url)
      ? { path: '/ph', fragment: 'accounts' }
      : { path: '/', fragment: 'assistant' };
  });
}
