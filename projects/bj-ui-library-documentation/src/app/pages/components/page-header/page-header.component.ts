import { Component } from '@angular/core';
import { BjBadgeComponent } from '@twentyninelab/bj-ui-library/ui/bj-badge';
import { BjButtonComponent } from '@twentyninelab/bj-ui-library/ui/bj-button';
import { BjPageHeaderComponent } from '@twentyninelab/bj-ui-library/ui/bj-page-header';
import { PageComponent } from '../../../domains/_ui/components/page/page.component';
import { ExplanationWrapComponent } from '../../../domains/doc/components/explanationWrap/explanationWrap.doc.component';
import { CodeExampleComponent } from '../../../domains/doc/components/code-example/code-example.component';
import { TableDocComponent } from '../../../domains/doc/components/table/table.doc.component';
import { CardDocComponent } from '../../../domains/doc/components/card/card.doc.component';
import { codeExample } from '../../../domains/doc/models/highlights';
import { TableRow } from '../../../domains/doc/models/documentation';

@Component({
  selector: 'app-page-header-page',
  imports: [
    BjPageHeaderComponent,
    BjButtonComponent,
    BjBadgeComponent,
    PageComponent,
    ExplanationWrapComponent,
    CodeExampleComponent,
    TableDocComponent,
    CardDocComponent,
  ],
  templateUrl: './page-header.component.html',
  styleUrl: './page-header.component.scss',
})
export class PageHeaderComponent {
  readonly docTableRow: TableRow[] = [
    {
      property: 'heading',
      type: 'string',
      default: `-`,
      required: true,
      description: 'Title of the page.',
    },
    {
      property: 'headingLevel',
      type: `1 | 2 | 3 | 4 | 5 | 6`,
      default: `1`,
      required: false,
      description: 'Level of the heading in the page outline. It does not change the size of the text.',
    },
    {
      property: 'subheading',
      type: 'string | null',
      default: `null`,
      required: false,
      description: 'Text below the title.',
    },
    {
      property: 'classes',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Extra classes for the page header.',
    },
  ];

  readonly overviewCode = codeExample(
    `<bj-page-header heading="Home" subheading="Workspace" [headingLevel]="3">
  <bj-button>New container</bj-button>
</bj-page-header>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-page-header">
  <div class="bj-page-header__text">
    <h3 class="bj-page-header__heading">Home</h3>
    <p class="bj-page-header__subheading">Workspace</p>
  </div>
  <div class="bj-page-header__actions">
    <button type="button" class="bj-button bj-button--solid">New container</button>
  </div>
</div>`,
  );

  readonly beforeCode = codeExample(
    `<bj-page-header heading="Home" [headingLevel]="4">
  <bj-badge bjPageHeaderBefore>Owner</bj-badge>
  <bj-button>New container</bj-button>
  <bj-button variant="outline">Settings</bj-button>
</bj-page-header>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-page-header">
  <div class="bj-page-header__text">
    <div class="bj-badge bj-radius-xxs bj-bg-gray-300">Owner</div>
    <h4 class="bj-page-header__heading">Home</h4>
  </div>
  <div class="bj-page-header__actions">
    <button type="button" class="bj-button bj-button--solid">New container</button>
    <button type="button" class="bj-button bj-button--outline">Settings</button>
  </div>
</div>`,
  );

  readonly plainCode = codeExample(
    `<bj-page-header
  heading="Search"
  subheading="Find an item by name, description or tag."
  [headingLevel]="4">
</bj-page-header>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-page-header">
  <div class="bj-page-header__text">
    <h4 class="bj-page-header__heading">Search</h4>
    <p class="bj-page-header__subheading">Find an item by name, description or tag.</p>
  </div>
</div>`,
  );
}
