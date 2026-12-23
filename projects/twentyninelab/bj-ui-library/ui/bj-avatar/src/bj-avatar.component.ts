import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core";

export type AvatarSize = 'small' | 'default' | 'large' | 'extra-large';
export type AvatarShape = 'circle' | 'square';

@Component({
  selector: 'bj-avatar',
  templateUrl: './bj-avatar.component.html',
  styleUrls: ['./bj-avatar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'bj-avatar',
    '[class]': 'avatarClasses()',
    '[attr.role]': "accessibleName() ? 'img' : null",
    '[attr.aria-label]': 'accessibleName() || null',
  }
})
export class AvatarComponent {
  readonly userName = input.required<string>();
  readonly size = input<AvatarSize>('default');
  readonly shape = input<AvatarShape>('circle');

  /** Read by assistive technology in place of the initials. */
  protected readonly accessibleName = computed(() => this.userName().trim());
  protected readonly userNameInitials = computed(() => this.accessibleName().substring(0, 2));

  protected readonly avatarClasses = computed(() => ({
    'bj-avatar--square': this.shape() === 'square',
    'bj-avatar--small': this.size() === 'small',
    'bj-avatar--large': this.size() === 'large',
    'bj-avatar--extra-large': this.size() === 'extra-large'
  }));
}
