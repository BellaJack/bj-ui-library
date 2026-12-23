import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BjIconComponent } from '@twentyninelab/bj-ui-library/ui/bj-icon';

/** Takes the place of a list or a page without content. Buttons and links go in the content. */
@Component({
  selector: 'bj-empty-state',
  imports: [BjIconComponent],
  templateUrl: './bj-empty-state.component.html',
  styleUrls: ['./bj-empty-state.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
  },
})
export class BjEmptyStateComponent {
  readonly heading = input.required<string>();
  /** Level of the heading in the page outline. It does not change the size of the text. */
  readonly headingLevel = input<1 | 2 | 3 | 4 | 5 | 6>(2);
  readonly message = input<string | null>(null);
  /** Icon classes. The icon is decorative. */
  readonly icon = input<string | null>(null);
  readonly classes = input<string>('');

  protected readonly hostClasses = computed(() =>
    ['bj-empty-state', this.classes()].filter(Boolean).join(' '),
  );
}
