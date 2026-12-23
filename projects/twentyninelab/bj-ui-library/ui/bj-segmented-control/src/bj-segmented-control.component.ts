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
  viewChildren,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { BjIconComponent } from '@twentyninelab/bj-ui-library/ui/bj-icon';

export interface SegmentedControlOption<T = unknown> {
  readonly value: T;
  readonly label: string;
  /** Icon classes, e.g. `fas fa-house`. */
  readonly icon?: string;
  readonly isDisabled?: boolean;
}

let nextId = 0;

/**
 * A few options side by side, one of them selected. They are native radio buttons, so the keyboard
 * works as in any group of radio buttons. It also works with `ngModel` and reactive forms.
 */
@Component({
  selector: 'bj-segmented-control',
  imports: [BjIconComponent],
  templateUrl: './bj-segmented-control.component.html',
  styleUrls: ['./bj-segmented-control.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BjSegmentedControlComponent),
      multi: true,
    },
  ],
  host: {
    role: 'radiogroup',
    '[class]': 'hostClasses()',
    '[attr.aria-labelledby]': 'labelId',
    '[attr.aria-disabled]': "isGroupDisabled() ? 'true' : null",
    '(focusout)': 'onTouched()',
  },
})
export class BjSegmentedControlComponent<T = unknown> implements ControlValueAccessor {
  /** Groups the radio buttons: the browser moves the selection only among those with the same name. */
  protected readonly name = `bj-segmented-control-${nextId++}`;
  protected readonly labelId = `${this.name}-label`;

  readonly label = input.required<string>();
  /** Keeps the label only for assistive technology. */
  readonly isLabelHidden = input(false, { transform: booleanAttribute });
  readonly options = input.required<readonly SegmentedControlOption<T>[]>();
  /** Value of the selected option. Options are compared with `===`. */
  readonly value = model<T | null>(null);
  readonly isDisabled = input(false, { transform: booleanAttribute });
  readonly classes = input<string>('');

  private readonly isDisabledByForm = signal(false);
  protected readonly isGroupDisabled = computed(() => this.isDisabled() || this.isDisabledByForm());

  protected readonly hostClasses = computed(() =>
    ['bj-segmented-control', this.classes()].filter(Boolean).join(' '),
  );

  private readonly radios = viewChildren<string, ElementRef<HTMLInputElement>>('radio', {
    read: ElementRef,
  });

  private onChange: (value: T) => void = () => undefined;
  protected onTouched: () => void = () => undefined;

  constructor() {
    // The browser checks a clicked radio button on its own. When the form puts the old value back at
    // once, the binding in the template sees no change, so the state has to be written again.
    effect(() => {
      const value = this.value();
      const options = this.options();

      this.radios().forEach((radio, index) => {
        radio.nativeElement.checked = options[index]?.value === value;
      });
    });
  }

  writeValue(value: T | null): void {
    this.value.set(value);
  }

  registerOnChange(fn: (value: T) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabledByForm.set(isDisabled);
  }

  protected select(value: T): void {
    this.value.set(value);
    this.onChange(value);
  }
}
