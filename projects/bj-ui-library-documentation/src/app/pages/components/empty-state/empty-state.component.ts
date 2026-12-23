import { Component } from '@angular/core';
import { BjButtonComponent } from '@twentyninelab/bj-ui-library/ui/bj-button';
import { BjEmptyStateComponent } from '@twentyninelab/bj-ui-library/ui/bj-empty-state';
import { PageComponent } from '../../../domains/_ui/components/page/page.component';
import { ExplanationWrapComponent } from '../../../domains/doc/components/explanationWrap/explanationWrap.doc.component';
import { CodeExampleComponent } from '../../../domains/doc/components/code-example/code-example.component';
import { TableDocComponent } from '../../../domains/doc/components/table/table.doc.component';
import { CardDocComponent } from '../../../domains/doc/components/card/card.doc.component';
import { codeExample } from '../../../domains/doc/models/highlights';
import { TableRow } from '../../../domains/doc/models/documentation';

@Component({
  selector: 'app-empty-state-page',
  imports: [
    BjEmptyStateComponent,
    BjButtonComponent,
    PageComponent,
    ExplanationWrapComponent,
    CodeExampleComponent,
    TableDocComponent,
    CardDocComponent,
  ],
  templateUrl: './empty-state.component.html',
  styleUrl: './empty-state.component.scss',
})
export class EmptyStateComponent {
  readonly docTableRow: TableRow[] = [
    {
      property: 'heading',
      type: 'string',
      default: `-`,
      required: true,
      description: 'Short title.',
    },
    {
      property: 'headingLevel',
      type: `1 | 2 | 3 | 4 | 5 | 6`,
      default: `2`,
      required: false,
      description: 'Level of the heading in the page outline. It does not change the size of the text.',
    },
    {
      property: 'message',
      type: 'string | null',
      default: `null`,
      required: false,
      description: 'Text below the heading.',
    },
    {
      property: 'icon',
      type: 'string | null',
      default: `null`,
      required: false,
      description: 'Icon classes. The icon is decorative.',
    },
    {
      property: 'classes',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Extra classes for the empty state.',
    },
  ];

  readonly overviewCode = codeExample(
    `<bj-empty-state
  icon="fas fa-boxes-stacked"
  heading="No containers"
  [headingLevel]="3"
  message="Start from the main places, such as the rooms of your home.">
  <bj-button>New container</bj-button>
</bj-empty-state>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-empty-state">
  <i aria-hidden="true" class="fas fa-boxes-stacked bj-ty-icon-xl bj-empty-state__icon"></i>
  <h3 class="bj-empty-state__heading">No containers</h3>
  <p class="bj-empty-state__message">Start from the main places, such as the rooms of your home.</p>
  <div class="bj-empty-state__actions">
    <button type="button" class="bj-button bj-button--solid">New container</button>
  </div>
</div>`,
  );

  readonly searchCode = codeExample(
    `<bj-empty-state
  icon="fas fa-magnifying-glass"
  heading="No items found"
  [headingLevel]="4"
  message="Try another word, or search in all your workspaces.">
</bj-empty-state>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-empty-state">
  <i aria-hidden="true" class="fas fa-magnifying-glass bj-ty-icon-xl bj-empty-state__icon"></i>
  <h4 class="bj-empty-state__heading">No items found</h4>
  <p class="bj-empty-state__message">Try another word, or search in all your workspaces.</p>
</div>`,
  );

  readonly minimalCode = codeExample(
    `<bj-empty-state heading="The trash is empty" [headingLevel]="4"></bj-empty-state>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-empty-state">
  <h4 class="bj-empty-state__heading">The trash is empty</h4>
</div>`,
  );
}
