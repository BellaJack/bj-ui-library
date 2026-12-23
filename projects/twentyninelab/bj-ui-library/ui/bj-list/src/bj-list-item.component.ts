import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { BjListComponent } from './bj-list.component';

/**
 * One element of a `bjList`. Elements with the `bjListItemStart` attribute, such as an icon, go before
 * the text; those with `bjListItemEnd`, such as a badge or some buttons, go after it.
 */
@Component({
  selector: 'li[bjListItem]',
  templateUrl: './bj-list-item.component.html',
  styleUrls: ['./bj-list-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
  },
})
export class BjListItemComponent {
  private readonly list = inject(BjListComponent);

  readonly classes = input<string>('');

  protected readonly hostClasses = computed(() =>
    ['bj-list__item', `bj-list__item--${this.list.variant()}`, this.classes()]
      .filter(Boolean)
      .join(' '),
  );
}
