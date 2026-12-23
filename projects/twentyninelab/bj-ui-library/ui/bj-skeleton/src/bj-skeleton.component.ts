import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type BjSkeletonShape = 'default' | 'circle';

/**
 * Placeholder with the size of the content that is loading. It is hidden from assistive technology:
 * tell that the page is loading with a text next to it.
 */
@Component({
  selector: 'bj-skeleton',
  template: '',
  styleUrls: ['./bj-skeleton.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[class]': 'hostClasses()',
    '[style.inline-size]': 'inlineSize()',
    '[style.block-size]': 'height()',
  },
})
export class BjSkeletonComponent {
  /** Any CSS length. Without it a circle is as wide as it is high, the default shape fills the row. */
  readonly width = input<string>('');
  /** Any CSS length. */
  readonly height = input<string>('1rem');
  readonly shape = input<BjSkeletonShape>('default');
  readonly classes = input<string>('');

  protected readonly inlineSize = computed(
    () => this.width() || (this.shape() === 'circle' ? this.height() : '100%'),
  );

  protected readonly hostClasses = computed(() =>
    ['bj-skeleton', this.shape() === 'circle' ? 'bj-skeleton--circle' : '', this.classes()]
      .filter(Boolean)
      .join(' '),
  );
}
