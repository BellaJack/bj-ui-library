import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type ListVariant = 'divided' | 'cards';

/** A list of elements with the same structure. It wraps `li[bjListItem]` elements. */
@Component({
  selector: 'ul[bjList], ol[bjList]',
  template: '<ng-content></ng-content>',
  styleUrls: ['./bj-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    // Safari does not tell that it is a list when the bullets are hidden
    role: 'list',
    '[class]': 'hostClasses()',
  },
})
export class BjListComponent {
  /** `divided` puts one element per row, `cards` puts as many as they fit side by side. */
  readonly variant = input<ListVariant>('divided');
  readonly classes = input<string>('');

  protected readonly hostClasses = computed(() =>
    ['bj-list', `bj-list--${this.variant()}`, this.classes()].filter(Boolean).join(' '),
  );
}
