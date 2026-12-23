import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * Title of a page with its actions. Buttons and links go in the content; an element with the
 * `bjPageHeaderBefore` attribute, such as a badge, goes above the title.
 */
@Component({
  selector: 'bj-page-header',
  templateUrl: './bj-page-header.component.html',
  styleUrls: ['./bj-page-header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
  },
})
export class BjPageHeaderComponent {
  readonly heading = input.required<string>();
  /** Level of the heading in the page outline. It does not change the size of the text. */
  readonly headingLevel = input<1 | 2 | 3 | 4 | 5 | 6>(1);
  readonly subheading = input<string | null>(null);
  readonly classes = input<string>('');

  protected readonly hostClasses = computed(() =>
    ['bj-page-header', this.classes()].filter(Boolean).join(' '),
  );
}
