import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  numberAttribute,
} from '@angular/core';
import { BjIconComponent } from '@twentyninelab/bj-ui-library/ui/bj-icon';
import { paginationItems } from './bj-pagination.utils';

/** Buttons to browse a list split into pages. It shows nothing when there is only one page. */
@Component({
  selector: 'bj-pagination',
  imports: [BjIconComponent],
  templateUrl: './bj-pagination.component.html',
  styleUrls: ['./bj-pagination.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
  },
})
export class BjPaginationComponent {
  /** Number of elements in the whole list. */
  readonly total = input.required({ transform: numberAttribute });
  /** Number of elements in a page. */
  readonly pageSize = input(10, { transform: numberAttribute });
  /** Current page, starting from 1. */
  readonly page = model(1);
  /** Number of pages to show on each side of the current one. */
  readonly siblingCount = input(1, { transform: numberAttribute });

  readonly label = input<string>('Pagination');
  readonly previousLabel = input<string>('Previous page');
  readonly nextLabel = input<string>('Next page');
  /** Read before the number of each page. */
  readonly pageLabel = input<string>('Page');
  readonly classes = input<string>('');

  readonly pageCount = computed(() =>
    Math.max(Math.ceil(this.total() / Math.max(this.pageSize(), 1)) || 1, 1),
  );

  /** The list can get shorter while the last page is open. */
  protected readonly currentPage = computed(() =>
    Math.min(Math.max(this.page(), 1), this.pageCount()),
  );

  protected readonly items = computed(() =>
    paginationItems(this.currentPage(), this.pageCount(), Math.max(this.siblingCount(), 0)),
  );

  protected readonly hostClasses = computed(() =>
    ['bj-pagination', this.classes()].filter(Boolean).join(' '),
  );

  /**
   * In a narrow space only the first, the last and the current page are visible. The page next to the
   * first or the last one turns into a gap, when there is no other gap on that side.
   */
  protected compactClass(page: number): string {
    const current = this.currentPage();
    const last = this.pageCount();

    if (page === 1 || page === last || page === current) {
      return '';
    }

    const items = this.items();
    const hasGap = (key: string) => items.some((item) => item.key === key);
    const isGap =
      (page === 2 && current > 2 && !hasGap('gap-start')) ||
      (page === last - 1 && current < last - 1 && !hasGap('gap-end'));

    return isGap ? 'bj-pagination__compact-gap' : 'bj-pagination__compact-hidden';
  }

  protected goTo(page: number): void {
    if (page >= 1 && page <= this.pageCount() && page !== this.currentPage()) {
      this.page.set(page);
    }
  }
}
