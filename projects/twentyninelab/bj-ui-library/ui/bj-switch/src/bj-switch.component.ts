import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  forwardRef,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/**
 * Turns something on and off right away. It is a native checkbox with the `switch` role, and it also
 * works with `ngModel` and reactive forms.
 */
@Component({
  selector: 'bj-switch',
  templateUrl: './bj-switch.component.html',
  styleUrls: ['./bj-switch.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BjSwitchComponent), multi: true },
  ],
  host: {
    '[class]': 'hostClasses()',
  },
})
export class BjSwitchComponent implements ControlValueAccessor {
  /** What it turns on. It must not change with the state. */
  readonly label = input.required<string>();
  /** Keeps the label only for assistive technology. */
  readonly isLabelHidden = input(false, { transform: booleanAttribute });
  readonly isChecked = model(false);
  readonly isDisabled = input(false, { transform: booleanAttribute });
  readonly classes = input<string>('');

  private readonly control = viewChild.required<ElementRef<HTMLInputElement>>('control');
  private readonly isDisabledByForm = signal(false);
  protected readonly isControlDisabled = computed(
    () => this.isDisabled() || this.isDisabledByForm(),
  );

  protected readonly hostClasses = computed(() =>
    ['bj-switch', this.classes()].filter(Boolean).join(' '),
  );

  private onChange: (isChecked: boolean) => void = () => undefined;
  protected onTouched: () => void = () => undefined;

  constructor() {
    // The browser changes a clicked checkbox on its own. When the form puts the old value back at
    // once, the binding in the template sees no change, so the state has to be written again.
    effect(() => {
      this.control().nativeElement.checked = this.isChecked();
    });
  }

  writeValue(isChecked: boolean | null): void {
    this.isChecked.set(!!isChecked);
  }

  registerOnChange(fn: (isChecked: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabledByForm.set(isDisabled);
  }

  protected toggle(isChecked: boolean): void {
    this.isChecked.set(isChecked);
    this.onChange(isChecked);
  }
}
