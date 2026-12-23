import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { UiMessageSeverity } from '@twentyninelab/bj-ui-library/models/ui';
import { BjIconComponent } from '@twentyninelab/bj-ui-library/ui/bj-icon';
import { MESSAGE_ICONS } from './bj-message.utils';

/**
 * Inline message. It is static by default: add `role="alert"` or `role="status"` to the element
 * when it appears after the page has loaded and has to be announced.
 */
@Component({
  selector: 'bj-message',
  imports: [BjIconComponent],
  templateUrl: './bj-message.component.html',
  styleUrls: ['./bj-message.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
  },
})
export class BjMessageComponent {
  readonly severity = input<UiMessageSeverity>('info');
  /** Bold text above the content. */
  readonly heading = input<string>('');
  /** Icon classes that replace the ones of the severity. */
  readonly icon = input<string>('');
  /** Text alternative of the icon, when the content alone does not tell the severity. */
  readonly iconLabel = input<string>('');
  readonly classes = input<string>('');

  protected readonly iconClasses = computed(() => this.icon() || MESSAGE_ICONS[this.severity()]);

  protected readonly hostClasses = computed(() =>
    ['bj-message', `bj-message--${this.severity()}`, this.classes()].filter(Boolean).join(' '),
  );
}
