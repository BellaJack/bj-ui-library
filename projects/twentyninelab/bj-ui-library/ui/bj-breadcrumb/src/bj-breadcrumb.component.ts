import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Path from the home page to the current one. It wraps `li[bjBreadcrumbItem]` elements. */
@Component({
  selector: 'bj-breadcrumb',
  templateUrl: './bj-breadcrumb.component.html',
  styleUrls: ['./bj-breadcrumb.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
  },
})
export class BjBreadcrumbComponent {
  /** Name of the navigation. */
  readonly label = input<string>('Breadcrumb');
  readonly classes = input<string>('');

  protected readonly hostClasses = computed(() =>
    ['bj-breadcrumb', this.classes()].filter(Boolean).join(' '),
  );
}
