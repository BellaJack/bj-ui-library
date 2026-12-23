import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  forwardRef,
  input,
} from '@angular/core';
import { BjInputComponent } from './bj-input.component';

let nextId = 0;

/**
 * Label, hint and errors of one form control. A projected `bjInput` is linked to them on its own;
 * any other control needs the same id as `controlId`, and `describedBy()` when it supports it.
 */
@Component({
  selector: 'bj-form-field',
  exportAs: 'bjFormField',
  templateUrl: './bj-form-field.component.html',
  styleUrls: ['./bj-form-field.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
  },
})
export class BjFormFieldComponent {
  private readonly generatedId = `bj-form-field-${nextId++}`;
  private readonly control = contentChild(
    forwardRef(() => BjInputComponent),
    { descendants: true },
  );

  readonly label = input.required<string>();
  /** Short note after the label, e.g. `(optional)`. */
  readonly labelNote = input<string>('');
  readonly hint = input<string>('');
  /** One or more messages. The control is invalid as long as there is one. */
  readonly error = input<string | readonly string[] | null | undefined>(null);
  /** Id of the control, when it is not a `bjInput`. */
  readonly controlId = input<string>('');
  readonly classes = input<string>('');

  /** Id shared by the label and the control. */
  readonly id = computed(() => this.control()?.ownId || this.controlId() || this.generatedId);
  readonly errors = computed(() => {
    const error = this.error();

    return (typeof error === 'string' ? [error] : (error ?? [])).filter(Boolean);
  });
  readonly isInvalid = computed(() => this.errors().length > 0);

  protected readonly hintId = computed(() => `${this.id()}-hint`);
  protected readonly errorId = computed(() => `${this.id()}-error`);

  /** Ids of the visible hint and errors, for the `aria-describedby` of the control. */
  readonly describedBy = computed(
    () =>
      [this.hint() ? this.hintId() : '', this.isInvalid() ? this.errorId() : '']
        .filter(Boolean)
        .join(' ') || null,
  );

  protected readonly hostClasses = computed(() =>
    ['bj-form-field', this.classes()].filter(Boolean).join(' '),
  );
}
