import { Component } from '@angular/core';
import { BjMessageComponent } from '@twentyninelab/bj-ui-library/ui/bj-message';
import { PageComponent } from '../../../domains/_ui/components/page/page.component';
import { ExplanationWrapComponent } from '../../../domains/doc/components/explanationWrap/explanationWrap.doc.component';
import { CodeExampleComponent } from '../../../domains/doc/components/code-example/code-example.component';
import { TableDocComponent } from '../../../domains/doc/components/table/table.doc.component';
import { CardDocComponent } from '../../../domains/doc/components/card/card.doc.component';
import { codeExample } from '../../../domains/doc/models/highlights';
import { TableRow } from '../../../domains/doc/models/documentation';

@Component({
  selector: 'app-message-page',
  imports: [
    BjMessageComponent,
    PageComponent,
    ExplanationWrapComponent,
    CodeExampleComponent,
    TableDocComponent,
    CardDocComponent,
  ],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  readonly docTableRow: TableRow[] = [
    {
      property: 'severity',
      type: `'info' | 'success' | 'warning' | 'error'`,
      default: `'info'`,
      required: false,
      description: 'Color and icon of the message.',
    },
    {
      property: 'heading',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Bold text above the content.',
    },
    {
      property: 'icon',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Icon classes that replace the ones of the severity.',
    },
    {
      property: 'iconLabel',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Text alternative of the icon. Without it the icon is hidden from assistive technology.',
    },
    {
      property: 'classes',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Extra classes for the message.',
    },
  ];

  readonly overviewCode = codeExample(
    `<bj-message>Your trial ends in three days.</bj-message>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-message bj-message--info">
  <i aria-hidden="true" class="fas fa-circle-info bj-ty-icon"></i>
  <div class="bj-message__content">Your trial ends in three days.</div>
</div>`,
  );

  readonly severitiesCode = codeExample(
    `<bj-message severity="info">The label prints on A4 paper.</bj-message>
<bj-message severity="success">Your password has been changed.</bj-message>
<bj-message severity="warning">This link expires in one hour.</bj-message>
<bj-message severity="error">The email or the password is wrong.</bj-message>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-message bj-message--info">
  <i aria-hidden="true" class="fas fa-circle-info bj-ty-icon"></i>
  <div class="bj-message__content">The label prints on A4 paper.</div>
</div>
<div class="bj-message bj-message--success">
  <i aria-hidden="true" class="fas fa-circle-check bj-ty-icon"></i>
  <div class="bj-message__content">Your password has been changed.</div>
</div>
<div class="bj-message bj-message--warning">
  <i aria-hidden="true" class="fas fa-triangle-exclamation bj-ty-icon"></i>
  <div class="bj-message__content">This link expires in one hour.</div>
</div>
<div class="bj-message bj-message--error">
  <i aria-hidden="true" class="fas fa-circle-exclamation bj-ty-icon"></i>
  <div class="bj-message__content">The email or the password is wrong.</div>
</div>`,
  );

  readonly headingCode = codeExample(
    `<bj-message severity="warning" heading="The deletion is final">
  You will lose every item in this workspace.
</bj-message>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-message bj-message--warning">
  <i aria-hidden="true" class="fas fa-triangle-exclamation bj-ty-icon"></i>
  <div class="bj-message__content">
    <strong class="bj-message__heading">The deletion is final</strong>
    You will lose every item in this workspace.
  </div>
</div>`,
  );

  readonly announcedCode = codeExample(
    `<bj-message severity="error" role="alert">The email or the password is wrong.</bj-message>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-message bj-message--error" role="alert">
  <i aria-hidden="true" class="fas fa-circle-exclamation bj-ty-icon"></i>
  <div class="bj-message__content">The email or the password is wrong.</div>
</div>`,
  );
}
