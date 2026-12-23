import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { UiBadgeSeverity, UiRadius } from '@twentyninelab/bj-ui-library/models/ui';
import { UICommonService } from '@twentyninelab/bj-ui-library/services/ui';

export enum BadgeSize {
  SMALL = 'small',
  MEDIUM = 'medium',
  LARGE = 'large',
  FULL = 'full'
}

@Component({
  selector: 'bj-badge',
  templateUrl: './bj-badge.component.html',
  styleUrls: ['./bj-badge.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BjBadgeComponent {
  private readonly uiCommonService = inject(UICommonService);

  /** Background utility class. Ignored when there is a severity. */
  readonly backgroundColor = input<string>('bj-bg-gray-300');
  readonly classes = input<string>('');
  readonly contentClass = input<string>('');
  readonly iconPosition = input<'left' | 'right'>('left');
  readonly radius = input<UiRadius>('small');
  /** Status colors. The text must tell the status too. */
  readonly severity = input<UiBadgeSeverity | null>(null);
  readonly size = input<BadgeSize | string>('');
  readonly style = input<string>('');
  readonly variant = input<string>('');

  protected readonly badgeClasses = computed(() =>
    [
      this.classes(),
      this.uiCommonService.getRadiusClass(this.radius()),
      this.variant() ? `bj-badge--${this.variant()}` : '',
      this.severity() ? `bj-badge--severity-${this.severity()}` : this.backgroundColor(),
      this.contentClass(),
      this.sizeClass(),
      this.iconPosition() === 'right' ? 'bj-badge--icon-right' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  private readonly sizeClass = computed(() => {
    const size = this.size();
    if (size === BadgeSize.FULL) {
      return 'u-w-full bj-justify-center';
    }

    return size ? `bj-badge--${size}` : '';
  });
}
