import { Directive, ElementRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { fromEvent } from 'rxjs';

import type { AppState } from './app.config';
import { TrackingTagsAction } from './models/destinos-viajes-state.model';

@Directive({ selector: '[appTrackearClick]' })
export class TrackearClick {
  private element: HTMLElement = inject(ElementRef).nativeElement;
  private store: Store<AppState> = inject(Store);

  constructor() {
    fromEvent(this.element, 'click')
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.track());
  }

  track(): void {
    const elemTags = this.element.getAttribute('data-trackear-tags')?.split(' ') ?? [];
    console.log(`|||||||||| track evento: "${elemTags}"`);
    this.store.dispatch(new TrackingTagsAction(elemTags));
  }
}