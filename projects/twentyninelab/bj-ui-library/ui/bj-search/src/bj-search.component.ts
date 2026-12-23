import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  effect,
  ElementRef,
  inject,
  input,
  output,
  Renderer2,
} from '@angular/core';
import { BjInputComponent } from '@twentyninelab/bj-ui-library/ui/bj-form-field';
import { BjIconComponent } from '@twentyninelab/bj-ui-library/ui/bj-icon';

/**
 * Adds a search icon and a button that clears the projected `bjInput`. The control stays a native
 * input, so forms and `(input)` work on it directly.
 */
@Component({
  selector: 'bj-search',
  imports: [BjIconComponent],
  templateUrl: './bj-search.component.html',
  styleUrls: ['./bj-search.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
  },
})
export class BjSearchComponent {
  private readonly renderer = inject(Renderer2);
  private readonly control = contentChild.required(BjInputComponent, {
    read: ElementRef<HTMLInputElement>,
  });

  readonly clearLabel = input<string>('Clear search');
  readonly classes = input<string>('');

  /** The button has cleared the text. The control has already sent its `input` event. */
  readonly cleared = output<void>();

  protected readonly hostClasses = computed(() =>
    ['bj-search', this.classes()].filter(Boolean).join(' '),
  );

  constructor() {
    // The styles hide the button through `:placeholder-shown`, which needs a placeholder. This way
    // the button follows every change of the value, also the ones made by the form.
    effect(() => {
      const element = this.control().nativeElement;

      if (!element.getAttribute('placeholder')) {
        this.renderer.setAttribute(element, 'placeholder', ' ');
      }
    });
  }

  protected clear(): void {
    const element = this.control().nativeElement;

    element.value = '';
    element.dispatchEvent(new Event('input', { bubbles: true }));
    element.focus();
    this.cleared.emit();
  }
}
