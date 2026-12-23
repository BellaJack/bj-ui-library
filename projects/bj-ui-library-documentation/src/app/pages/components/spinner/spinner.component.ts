import { Component } from '@angular/core';
import { BjSpinnerComponent } from '@twentyninelab/bj-ui-library/ui/bj-spinner';
import { PageComponent } from '../../../domains/_ui/components/page/page.component';
import { ExplanationWrapComponent } from '../../../domains/doc/components/explanationWrap/explanationWrap.doc.component';
import { CodeExampleComponent } from '../../../domains/doc/components/code-example/code-example.component';
import { TableDocComponent } from '../../../domains/doc/components/table/table.doc.component';
import { CardDocComponent } from '../../../domains/doc/components/card/card.doc.component';
import { codeExample } from '../../../domains/doc/models/highlights';
import { TableRow } from '../../../domains/doc/models/documentation';

@Component({
  selector: 'app-spinner-page',
  imports: [
    BjSpinnerComponent,
    PageComponent,
    ExplanationWrapComponent,
    CodeExampleComponent,
    TableDocComponent,
    CardDocComponent,
  ],
  templateUrl: './spinner.component.html',
  styleUrl: './spinner.component.scss',
})
export class SpinnerComponent {
  readonly docTableRow: TableRow[] = [
    {
      property: 'label',
      type: 'string',
      default: `'Loading'`,
      required: false,
      description: 'What is loading.',
    },
    {
      property: 'isLabelHidden',
      type: 'boolean',
      default: 'false',
      required: false,
      description: 'Keeps the label only for assistive technology.',
    },
    {
      property: 'size',
      type: `'sm' | 'md' | 'lg'`,
      default: `'md'`,
      required: false,
      description: 'Size of the circle.',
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
    `<bj-spinner label="Loading the invitation" />`,
    `<!-- These styles live in the Angular component -->
<div class="bj-spinner bj-spinner--md" role="status">
  <span class="bj-spinner__circle" aria-hidden="true"></span>
  <span>Loading the invitation</span>
</div>`,
  );

  readonly smallCode = codeExample(
    `<bj-spinner label="Loading the comments" size="sm" isLabelHidden />`,
    `<!-- These styles live in the Angular component -->
<div class="bj-spinner bj-spinner--sm" role="status">
  <span class="bj-spinner__circle" aria-hidden="true"></span>
  <span class="u-v-hidden">Loading the comments</span>
</div>`,
  );

  readonly largeCode = codeExample(
    `<bj-spinner label="Checking your email address" size="lg" />`,
    `<!-- These styles live in the Angular component -->
<div class="bj-spinner bj-spinner--lg" role="status">
  <span class="bj-spinner__circle" aria-hidden="true"></span>
  <span>Checking your email address</span>
</div>`,
  );
}
