import { Component } from '@angular/core';
import { BjFormFieldComponent, BjInputComponent } from '@twentyninelab/bj-ui-library/ui/bj-form-field';
import { PageComponent } from '../../../domains/_ui/components/page/page.component';
import { ExplanationWrapComponent } from '../../../domains/doc/components/explanationWrap/explanationWrap.doc.component';
import { CodeExampleComponent } from '../../../domains/doc/components/code-example/code-example.component';
import { TableDocComponent } from '../../../domains/doc/components/table/table.doc.component';
import { CardDocComponent } from '../../../domains/doc/components/card/card.doc.component';
import { codeExample } from '../../../domains/doc/models/highlights';
import { TableRow } from '../../../domains/doc/models/documentation';

@Component({
  selector: 'app-form-field-page',
  imports: [
    BjFormFieldComponent,
    BjInputComponent,
    PageComponent,
    ExplanationWrapComponent,
    CodeExampleComponent,
    TableDocComponent,
    CardDocComponent,
  ],
  templateUrl: './form-field.component.html',
  styleUrl: './form-field.component.scss',
})
export class FormFieldComponent {
  readonly docTableRow: TableRow[] = [
    {
      property: 'label',
      type: 'string',
      default: '-',
      required: true,
      description: 'Text of the label.',
    },
    {
      property: 'labelNote',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Short note after the label, for example <code>(optional)</code>.',
    },
    {
      property: 'hint',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Help shown under the control.',
    },
    {
      property: 'error',
      type: 'string | string[] | null',
      default: 'null',
      required: false,
      description: 'One or more error messages. The control is invalid as long as there is one.',
    },
    {
      property: 'controlId',
      type: 'string',
      default: 'generated',
      required: false,
      description: 'Id of the control, when it is not a <code>bjInput</code>.',
    },
    {
      property: 'classes',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Extra classes for the field.',
    },
    {
      property: 'bjInput: isInvalid',
      type: 'boolean',
      default: 'false',
      required: false,
      description: 'Marks the control as invalid when it is used without a form field.',
    },
    {
      property: 'bjInput: classes',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Extra classes for the control, for example <code>bj-input-small</code>.',
    },
  ];

  readonly overviewCode = codeExample(
    `<bj-form-field label="Email" hint="We only use it to sign you in.">
  <input bjInput type="email" autocomplete="email" />
</bj-form-field>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-form-field">
  <label class="bj-form-field__label" for="email">Email</label>
  <input class="bj-input" id="email" type="email" autocomplete="email" aria-describedby="email-hint" />
  <div class="bj-form-field__hint" id="email-hint">We only use it to sign you in.</div>
  <div aria-live="polite"></div>
</div>`,
  );

  readonly errorCode = codeExample(
    `<bj-form-field label="Name" error="Enter your name.">
  <input bjInput type="text" autocomplete="name" />
</bj-form-field>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-form-field">
  <label class="bj-form-field__label" for="name">Name</label>
  <input class="bj-input" id="name" type="text" autocomplete="name" aria-invalid="true" aria-describedby="name-error" />
  <div aria-live="polite">
    <div class="bj-form-field__error" id="name-error"><p>Enter your name.</p></div>
  </div>
</div>`,
  );

  readonly textareaCode = codeExample(
    `<bj-form-field label="Description" labelNote="(optional)">
  <textarea bjInput rows="3"></textarea>
</bj-form-field>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-form-field">
  <label class="bj-form-field__label" for="description">
    Description <span class="bj-form-field__note">(optional)</span>
  </label>
  <textarea class="bj-input" id="description" rows="3"></textarea>
</div>`,
  );

  readonly otherCode = codeExample(
    `<bj-form-field label="Role" controlId="role" hint="You can change it later." #role="bjFormField">
  <select id="role" class="bj-input" [attr.aria-describedby]="role.describedBy()">
    <option>Editor</option>
    <option>Reader</option>
  </select>
</bj-form-field>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-form-field">
  <label class="bj-form-field__label" for="role">Role</label>
  <select id="role" class="bj-input" aria-describedby="role-hint">
    <option>Editor</option>
    <option>Reader</option>
  </select>
  <div class="bj-form-field__hint" id="role-hint">You can change it later.</div>
</div>`,
  );

  readonly disabledCode = codeExample(
    `<bj-form-field label="Workspace">
  <input bjInput type="text" value="Home" disabled />
</bj-form-field>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-form-field">
  <label class="bj-form-field__label" for="workspace">Workspace</label>
  <input class="bj-input" id="workspace" type="text" value="Home" disabled />
</div>`,
  );
}
