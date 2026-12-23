import { Component, inject } from '@angular/core';
import { Seo } from '../../services/seo';

@Component({
  selector: 'app-terms',
  templateUrl: './terms.html',
})
export class Terms {
  constructor() {
    inject(Seo).update({
      title: 'Fimono | Terms of Use',
      description: 'The terms that apply to using the Fimono app.',
      path: 'terms',
    });
  }
}
