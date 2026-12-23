import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { UiIconColor, UiIconSize } from '@twentyninelab/bj-ui-library/models/ui';
import { UICommonService } from '@twentyninelab/bj-ui-library/services/ui';
import { BjIconComponent } from '@twentyninelab/bj-ui-library/ui/bj-icon';

export type BjIconRoundSize = 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large' | 'default';

@Component({
  selector: 'bj-icon-round',
  imports: [BjIconComponent],
  templateUrl: './bj-icon-round.component.html',
  styleUrls: ['./bj-icon-round.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BjIconRoundComponent {
  private readonly uiCommonService = inject(UICommonService);

  readonly icon = input<string>('');
  readonly classes = input<string>('');
  readonly size = input<BjIconRoundSize>('default');
  readonly color = input<UiIconColor>('default');
  readonly style = input<string>('');
  /** Text alternative for an icon that carries meaning. Without it the icon is decorative. */
  readonly ariaLabel = input<string>('');

  /** The small circle has no room for the matching icon size. */
  protected readonly iconSize = computed<UiIconSize>(() =>
    this.size() === 'small' ? 'extra-small' : this.size(),
  );

  protected readonly circleClasses = computed(() =>
    [
      this.classes(),
      this.sizeClass(),
      this.uiCommonService.getBackgroundClassByType(this.color()),
    ]
      .filter(Boolean)
      .join(' '),
  );

  private readonly sizeClass = computed(() => {
    const size = this.uiCommonService.getSizeAbbreviation(this.size());

    return size ? `bj-round-icon--${size}` : '';
  });
}
