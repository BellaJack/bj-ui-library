import { Component } from '@angular/core';
import { BjFormFieldComponent, BjInputComponent } from '@twentyninelab/bj-ui-library/ui/bj-form-field';
import { BjPasswordComponent } from '@twentyninelab/bj-ui-library/ui/bj-password';
import { PageComponent } from '../../../domains/_ui/components/page/page.component';
import { ExplanationWrapComponent } from '../../../domains/doc/components/explanationWrap/explanationWrap.doc.component';
import { CodeExampleComponent } from '../../../domains/doc/components/code-example/code-example.component';
import { TableDocComponent } from '../../../domains/doc/components/table/table.doc.component';
import { CardDocComponent } from '../../../domains/doc/components/card/card.doc.component';
import { codeExample } from '../../../domains/doc/models/highlights';
import { TableRow } from '../../../domains/doc/models/documentation';

@Component({
  selector: 'app-password-page',
  imports: [
    BjFormFieldComponent,
    BjInputComponent,
    BjPasswordComponent,
    PageComponent,
    ExplanationWrapComponent,
    CodeExampleComponent,
    TableDocComponent,
    CardDocComponent,
  ],
  templateUrl: './password.component.html',
  styleUrl: './password.component.scss',
})
export class PasswordComponent {
  readonly docTableRow: TableRow[] = [
    {
      property: 'isVisible',
      type: 'boolean',
      default: 'false',
      required: false,
      description: 'Shows the password. Supports two-way binding.',
    },
    {
      property: 'toggleLabel',
      type: 'string',
      default: `'Show password'`,
      required: false,
      description: 'Name of the button for assistive technology. It stays the same in both states.',
    },
    {
      property: 'classes',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Extra classes for the component.',
    },
  ];

  readonly overviewCode = codeExample(
    `<bj-form-field label="Password">
  <bj-password>
    <input bjInput type="password" autocomplete="current-password" />
  </bj-password>
</bj-form-field>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-form-field">
  <label class="bj-form-field__label" for="password">Password</label>
  <div class="bj-password">
    <input class="bj-input" id="password" type="password" autocomplete="current-password" spellcheck="false" autocapitalize="none" />
    <button type="button" class="bj-password__toggle" aria-pressed="false">
      <i aria-hidden="true" class="fas fa-eye bj-ty-icon"></i>
      <span class="u-v-hidden">Show password</span>
    </button>
  </div>
</div>`,
  );

  readonly newPasswordCode = codeExample(
    `<bj-form-field label="New password" hint="At least 12 characters.">
  <bj-password>
    <input bjInput type="password" autocomplete="new-password" />
  </bj-password>
</bj-form-field>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-form-field">
  <label class="bj-form-field__label" for="new-password">New password</label>
  <div class="bj-password">
    <input class="bj-input" id="new-password" type="password" autocomplete="new-password" spellcheck="false" autocapitalize="none" aria-describedby="new-password-hint" />
    <button type="button" class="bj-password__toggle" aria-pressed="false">
      <i aria-hidden="true" class="fas fa-eye bj-ty-icon"></i>
      <span class="u-v-hidden">Show password</span>
    </button>
  </div>
  <div class="bj-form-field__hint" id="new-password-hint">At least 12 characters.</div>
</div>`,
  );

  readonly translatedCode = codeExample(
    `<bj-form-field label="Password attuale">
  <bj-password toggleLabel="Mostra la password">
    <input bjInput type="password" autocomplete="current-password" />
  </bj-password>
</bj-form-field>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-form-field">
  <label class="bj-form-field__label" for="password-attuale">Password attuale</label>
  <div class="bj-password">
    <input class="bj-input" id="password-attuale" type="password" autocomplete="current-password" spellcheck="false" autocapitalize="none" />
    <button type="button" class="bj-password__toggle" aria-pressed="false">
      <i aria-hidden="true" class="fas fa-eye bj-ty-icon"></i>
      <span class="u-v-hidden">Mostra la password</span>
    </button>
  </div>
</div>`,
  );
}
