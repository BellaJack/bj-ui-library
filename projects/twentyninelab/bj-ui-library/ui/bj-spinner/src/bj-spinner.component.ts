import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type SpinnerSize = 'sm' | 'md' | 'lg';

/** Tells that a page or a section is loading, when its shape is not known yet. */
@Component({
  selector: 'bj-spinner',
  templateUrl: './bj-spinner.component.html',
  styleUrls: ['./bj-spinner.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'status',
    '[class]': 'hostClasses()',
  },
})
export class BjSpinnerComponent {
  /** What is loading. Always read by assistive technology. */
  readonly label = input<string>('Loading');
  readonly isLabelHidden = input(false, { transform: booleanAttribute });
  readonly size = input<SpinnerSize>('md');
  readonly classes = input<string>('');

  protected readonly hostClasses = computed(() =>
    ['bj-spinner', `bj-spinner--${this.size()}`, this.classes()].filter(Boolean).join(' '),
  );
}
