import { ChangeDetectionStrategy, Component, effect, input, model, output } from '@angular/core';

@Component({
  selector: 'bj-accordion',
  templateUrl: './bj-accordion.component.html',
  styleUrls: ['./bj-accordion.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BjAccordionComponent {
  readonly disabled = input<boolean>(false);
  readonly open = model<boolean | undefined>(undefined);
  readonly id = input.required<string>();
  readonly classes = input<string>('');
  readonly buttonClasses = input<string>('bj-flex bj-gap-small');
  readonly buttonLabel = input<string>('Toggle accordion');
  readonly contentClasses = input<string>('u-pt-sm');
  /** Exposes the button as a heading of this level, so the section shows up in the page outline. */
  readonly headingLevel = input<1 | 2 | 3 | 4 | 5 | 6 | null>(null);

  readonly statusChanges = output<boolean>();

  constructor() {
    effect(() => {
      const open = this.open();
      if (open !== undefined) {
        this.statusChanges.emit(open);
      }
    });
  }

  openAccordion() {
    this.open.set(true);
  }

  closeAccordion() {
    this.open.set(false);
  }

  toggleAccordion() {
    this.open.update((open) => !open);
  }

  /** @deprecated The height now follows the content on its own, so this method does nothing. */
  updateHeight() {}
}
