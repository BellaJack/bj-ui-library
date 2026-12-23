import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  HostAttributeToken,
  inject,
  input,
} from '@angular/core';
import { BjFormFieldComponent } from './bj-form-field.component';

/** Styles a native text control and links it to the `bj-form-field` around it, if any. */
@Component({
  selector: 'input[bjInput], textarea[bjInput]',
  template: '',
  styleUrls: ['./bj-input.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'field?.id() ?? ownId',
    '[attr.aria-describedby]': 'describedBy()',
    '[attr.aria-invalid]': "isInvalid() || field?.isInvalid() ? 'true' : null",
  },
})
export class BjInputComponent {
  protected readonly field = inject(BjFormFieldComponent, { optional: true });
  private readonly ownDescribedBy = inject(new HostAttributeToken('aria-describedby'), {
    optional: true,
  });

  /** The static `id` of the element, which wins over the one of the field. */
  readonly ownId = inject(new HostAttributeToken('id'), { optional: true });

  /** Marks the control as invalid without a field, which does it on its own. */
  readonly isInvalid = input(false, { transform: booleanAttribute });
  readonly classes = input<string>('');

  protected readonly hostClasses = computed(() =>
    ['bj-input', this.classes()].filter(Boolean).join(' '),
  );

  protected readonly describedBy = computed(
    () => [this.ownDescribedBy, this.field?.describedBy()].filter(Boolean).join(' ') || null,
  );
}
