import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BjSegmentedControlComponent } from '@twentyninelab/bj-ui-library/ui/bj-segmented-control';
import { PageComponent } from '../../../domains/_ui/components/page/page.component';
import { ExplanationWrapComponent } from '../../../domains/doc/components/explanationWrap/explanationWrap.doc.component';
import { CodeExampleComponent } from '../../../domains/doc/components/code-example/code-example.component';
import { TableDocComponent } from '../../../domains/doc/components/table/table.doc.component';
import { CardDocComponent } from '../../../domains/doc/components/card/card.doc.component';
import { codeExample } from '../../../domains/doc/models/highlights';
import { TableRow } from '../../../domains/doc/models/documentation';

@Component({
  selector: 'app-segmented-control-page',
  imports: [
    BjSegmentedControlComponent,
    ReactiveFormsModule,
    PageComponent,
    ExplanationWrapComponent,
    CodeExampleComponent,
    TableDocComponent,
    CardDocComponent,
  ],
  templateUrl: './segmented-control.component.html',
  styleUrl: './segmented-control.component.scss',
})
export class SegmentedControlComponent {
  readonly docTableRow: TableRow[] = [
    {
      property: 'label',
      type: 'string',
      default: '-',
      required: true,
      description: 'Name of the group.',
    },
    {
      property: 'options',
      type: 'SegmentedControlOption&lt;T&gt;[]',
      default: '-',
      required: true,
      description: 'Options with <code>value</code>, <code>label</code> and, if needed, <code>icon</code> and <code>isDisabled</code>.',
    },
    {
      property: 'value (model)',
      type: 'T | null',
      default: 'null',
      required: false,
      description: 'Value of the selected option. Supports <code>[(value)]</code>, <code>ngModel</code> and reactive forms.',
    },
    {
      property: 'isLabelHidden',
      type: 'boolean',
      default: 'false',
      required: false,
      description: 'Keeps the label only for assistive technology.',
    },
    {
      property: 'isDisabled',
      type: 'boolean',
      default: 'false',
      required: false,
      description: 'Disables the whole group.',
    },
    {
      property: 'classes',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Extra classes for the component.',
    },
  ];

  readonly days = [
    { value: 7, label: '7 days' },
    { value: 30, label: '30 days' },
    { value: 90, label: '90 days' },
  ];
  readonly day = signal<number | null>(7);

  readonly types = [
    { value: 'home', label: 'Home', icon: 'fas fa-house' },
    { value: 'office', label: 'Office', icon: 'fas fa-building' },
    { value: 'warehouse', label: 'Warehouse', icon: 'fas fa-warehouse' },
  ];
  readonly type = new FormControl('home');

  readonly sizes = [
    { value: 's', label: 'Small' },
    { value: 'm', label: 'Medium' },
    { value: 'l', label: 'Large' },
  ];

  readonly overviewCode = codeExample(
    `<bj-segmented-control label="Expiring within" [options]="days" [(value)]="day" />`,
    `<!-- These styles live in the Angular component -->
<div class="bj-segmented-control" role="radiogroup" aria-labelledby="days-label">
  <span class="bj-segmented-control__label" id="days-label">Expiring within</span>
  <div class="bj-segmented-control__options">
    <label class="bj-segmented-control__option">
      <input type="radio" class="bj-segmented-control__input" name="days" checked />
      <span>7 days</span>
    </label>
    <label class="bj-segmented-control__option">
      <input type="radio" class="bj-segmented-control__input" name="days" />
      <span>30 days</span>
    </label>
    <label class="bj-segmented-control__option">
      <input type="radio" class="bj-segmented-control__input" name="days" />
      <span>90 days</span>
    </label>
  </div>
</div>`,
  );

  readonly formCode = codeExample(
    `<bj-segmented-control label="Workspace type" [options]="types" [formControl]="type" />`,
    `<!-- These styles live in the Angular component -->
<div class="bj-segmented-control" role="radiogroup" aria-labelledby="types-label">
  <span class="bj-segmented-control__label" id="types-label">Workspace type</span>
  <div class="bj-segmented-control__options">
    <label class="bj-segmented-control__option">
      <input type="radio" class="bj-segmented-control__input" name="types" checked />
      <i aria-hidden="true" class="fas fa-house bj-ty-icon"></i>
      <span>Home</span>
    </label>
    <label class="bj-segmented-control__option">
      <input type="radio" class="bj-segmented-control__input" name="types" />
      <i aria-hidden="true" class="fas fa-building bj-ty-icon"></i>
      <span>Office</span>
    </label>
    <label class="bj-segmented-control__option">
      <input type="radio" class="bj-segmented-control__input" name="types" />
      <i aria-hidden="true" class="fas fa-warehouse bj-ty-icon"></i>
      <span>Warehouse</span>
    </label>
  </div>
</div>`,
  );

  readonly hiddenLabelCode = codeExample(
    `<bj-segmented-control label="Label size" isLabelHidden [options]="sizes" value="m" />`,
    `<!-- These styles live in the Angular component -->
<div class="bj-segmented-control" role="radiogroup" aria-labelledby="sizes-label">
  <span class="bj-segmented-control__label u-v-hidden" id="sizes-label">Label size</span>
  <div class="bj-segmented-control__options">
    <label class="bj-segmented-control__option">
      <input type="radio" class="bj-segmented-control__input" name="sizes" />
      <span>Small</span>
    </label>
    <label class="bj-segmented-control__option">
      <input type="radio" class="bj-segmented-control__input" name="sizes" checked />
      <span>Medium</span>
    </label>
    <label class="bj-segmented-control__option">
      <input type="radio" class="bj-segmented-control__input" name="sizes" />
      <span>Large</span>
    </label>
  </div>
</div>`,
  );

  readonly disabledCode = codeExample(
    `<bj-segmented-control label="Plan" isDisabled [options]="sizes" value="s" />`,
    `<!-- These styles live in the Angular component -->
<div class="bj-segmented-control" role="radiogroup" aria-labelledby="plan-label">
  <span class="bj-segmented-control__label" id="plan-label">Plan</span>
  <div class="bj-segmented-control__options">
    <label class="bj-segmented-control__option">
      <input type="radio" class="bj-segmented-control__input" name="plan" checked disabled />
      <span>Small</span>
    </label>
    <label class="bj-segmented-control__option">
      <input type="radio" class="bj-segmented-control__input" name="plan" disabled />
      <span>Medium</span>
    </label>
    <label class="bj-segmented-control__option">
      <input type="radio" class="bj-segmented-control__input" name="plan" disabled />
      <span>Large</span>
    </label>
  </div>
</div>`,
  );
}
