import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BjSwitchComponent } from '@twentyninelab/bj-ui-library/ui/bj-switch';
import { PageComponent } from '../../../domains/_ui/components/page/page.component';
import { ExplanationWrapComponent } from '../../../domains/doc/components/explanationWrap/explanationWrap.doc.component';
import { CodeExampleComponent } from '../../../domains/doc/components/code-example/code-example.component';
import { TableDocComponent } from '../../../domains/doc/components/table/table.doc.component';
import { CardDocComponent } from '../../../domains/doc/components/card/card.doc.component';
import { codeExample } from '../../../domains/doc/models/highlights';
import { TableRow } from '../../../domains/doc/models/documentation';

@Component({
  selector: 'app-switch-page',
  imports: [
    BjSwitchComponent,
    ReactiveFormsModule,
    PageComponent,
    ExplanationWrapComponent,
    CodeExampleComponent,
    TableDocComponent,
    CardDocComponent,
  ],
  templateUrl: './switch.component.html',
  styleUrl: './switch.component.scss',
})
export class SwitchComponent {
  readonly docTableRow: TableRow[] = [
    {
      property: 'label',
      type: 'string',
      default: '-',
      required: true,
      description: 'What the switch turns on.',
    },
    {
      property: 'isChecked (model)',
      type: 'boolean',
      default: 'false',
      required: false,
      description: 'State of the switch. Supports <code>[(isChecked)]</code>, <code>ngModel</code> and reactive forms.',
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
      description: 'Disables the switch.',
    },
    {
      property: 'classes',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Extra classes for the component.',
    },
  ];

  readonly isOnlyUnread = signal(false);
  readonly email = new FormControl(true);

  readonly overviewCode = codeExample(
    `<bj-switch label="Only unread" [(isChecked)]="isOnlyUnread" />`,
    `<!-- These styles live in the Angular component -->
<div class="bj-switch">
  <label class="bj-switch__label">
    <input type="checkbox" role="switch" class="bj-switch__control" />
    <span>Only unread</span>
  </label>
</div>`,
  );

  readonly formCode = codeExample(
    `<bj-switch label="Email notifications" [formControl]="email" />`,
    `<!-- These styles live in the Angular component -->
<div class="bj-switch">
  <label class="bj-switch__label">
    <input type="checkbox" role="switch" class="bj-switch__control" checked />
    <span>Email notifications</span>
  </label>
</div>`,
  );

  readonly hiddenLabelCode = codeExample(
    `<bj-switch label="Notifications from Garage" isLabelHidden />`,
    `<!-- These styles live in the Angular component -->
<div class="bj-switch">
  <label class="bj-switch__label">
    <input type="checkbox" role="switch" class="bj-switch__control" />
    <span class="u-v-hidden">Notifications from Garage</span>
  </label>
</div>`,
  );

  readonly disabledCode = codeExample(
    `<bj-switch label="Automatic backup" isDisabled [isChecked]="true" />`,
    `<!-- These styles live in the Angular component -->
<div class="bj-switch">
  <label class="bj-switch__label">
    <input type="checkbox" role="switch" class="bj-switch__control" checked disabled />
    <span>Automatic backup</span>
  </label>
</div>`,
  );
}
