import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  effect,
  ElementRef,
  inject,
  input,
  model,
  Renderer2,
} from '@angular/core';
import { BjInputComponent } from '@twentyninelab/bj-ui-library/ui/bj-form-field';
import { BjIconComponent } from '@twentyninelab/bj-ui-library/ui/bj-icon';

/**
 * Adds a button that shows and hides the text of the projected `bjInput`. The control stays a native
 * input, so forms, `autocomplete` and password managers work on it directly.
 */
@Component({
  selector: 'bj-password',
  imports: [BjIconComponent],
  templateUrl: './bj-password.component.html',
  styleUrls: ['./bj-password.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
  },
})
export class BjPasswordComponent {
  private readonly renderer = inject(Renderer2);
  private readonly control = contentChild.required(BjInputComponent, {
    read: ElementRef<HTMLInputElement>,
  });

  readonly isVisible = model(false);
  /** Name of the button. Its pressed state tells if the password is visible, so it never changes. */
  readonly toggleLabel = input<string>('Show password');
  readonly classes = input<string>('');

  protected readonly hostClasses = computed(() =>
    ['bj-password', this.classes()].filter(Boolean).join(' '),
  );

  constructor() {
    effect(() => {
      const element = this.control().nativeElement;

      this.renderer.setAttribute(element, 'type', this.isVisible() ? 'text' : 'password');
      // A visible password is plain text: keep it away from spell checkers and automatic capitals.
      this.renderer.setAttribute(element, 'spellcheck', 'false');
      this.renderer.setAttribute(element, 'autocapitalize', 'none');
    });
  }

  protected toggle(): void {
    this.isVisible.update((isVisible) => !isVisible);
  }
}
