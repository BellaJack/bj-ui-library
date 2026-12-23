import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { BjIconComponent } from '@twentyninelab/bj-ui-library/ui/bj-icon';

/** One step of a `bj-breadcrumb`. It wraps a link, or the plain name of the current page. */
@Component({
  selector: 'li[bjBreadcrumbItem]',
  imports: [BjIconComponent],
  templateUrl: './bj-breadcrumb-item.component.html',
  styleUrls: ['./bj-breadcrumb-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
  },
})
export class BjBreadcrumbItemComponent {
  /** The page people are on. It is the last step and needs no link. */
  readonly isCurrent = input(false, { transform: booleanAttribute });
  /** Icon classes, e.g. `fas fa-house`. */
  readonly icon = input<string>('');
  readonly classes = input<string>('');

  protected readonly hostClasses = computed(() =>
    ['bj-breadcrumb__item', this.classes()].filter(Boolean).join(' '),
  );
}
