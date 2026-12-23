import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Main link of a `bjListItem`. People can press the whole element, while assistive technology reads
 * only the text of the link.
 */
@Component({
  selector: 'a[bjListItemLink]',
  template: '<ng-content></ng-content>',
  styleUrls: ['./bj-list-item-link.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'bj-list__link',
  },
})
export class BjListItemLinkComponent {}
