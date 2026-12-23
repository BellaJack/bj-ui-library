import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { UiIconSize } from '@twentyninelab/bj-ui-library/models/ui';
import { UICommonService } from '@twentyninelab/bj-ui-library/services/ui';

@Component({
  selector: 'bj-icon',
  templateUrl: './bj-icon.component.html',
  styleUrls: ['./bj-icon.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BjIconComponent {
  private readonly uiCommonService = inject(UICommonService);

  readonly icon = input.required<string>();
  readonly classes = input<string>('');
  readonly size = input<UiIconSize>('default');
  /** Text alternative for an icon that carries meaning. Without it the icon is decorative. */
  readonly ariaLabel = input<string>('');

  protected readonly iconClasses = computed(() =>
    [this.icon(), this.classes(), this.sizeClass()].filter(Boolean).join(' '),
  );

  private readonly sizeClass = computed(() => {
    const size = this.uiCommonService.getSizeAbbreviation(this.size());

    return size ? `bj-ty-icon-${size}` : 'bj-ty-icon';
  });
}
