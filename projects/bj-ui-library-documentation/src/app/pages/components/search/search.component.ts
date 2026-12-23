import { Component } from '@angular/core';
import { BjFormFieldComponent, BjInputComponent } from '@twentyninelab/bj-ui-library/ui/bj-form-field';
import { BjSearchComponent } from '@twentyninelab/bj-ui-library/ui/bj-search';
import { PageComponent } from '../../../domains/_ui/components/page/page.component';
import { ExplanationWrapComponent } from '../../../domains/doc/components/explanationWrap/explanationWrap.doc.component';
import { CodeExampleComponent } from '../../../domains/doc/components/code-example/code-example.component';
import { TableDocComponent } from '../../../domains/doc/components/table/table.doc.component';
import { CardDocComponent } from '../../../domains/doc/components/card/card.doc.component';
import { codeExample } from '../../../domains/doc/models/highlights';
import { TableRow } from '../../../domains/doc/models/documentation';

@Component({
  selector: 'app-search-page',
  imports: [
    BjInputComponent,
    BjSearchComponent,
    BjFormFieldComponent,
    PageComponent,
    ExplanationWrapComponent,
    CodeExampleComponent,
    TableDocComponent,
    CardDocComponent,
  ],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss',
})
export class SearchComponent {
  readonly docTableRow: TableRow[] = [
    {
      property: 'clearLabel',
      type: 'string',
      default: `'Clear search'`,
      required: false,
      description: 'Name of the button for assistive technology.',
    },
    {
      property: 'classes',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Extra classes for the component.',
    },
    {
      property: 'cleared (output)',
      type: 'void',
      default: '-',
      required: false,
      description: 'The button has cleared the text. The control has already sent its <code>input</code> event.',
    },
  ];

  readonly overviewCode = codeExample(
    `<bj-search>
  <input bjInput type="search" aria-label="Search items" placeholder="Name or tag" />
</bj-search>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-search">
  <i aria-hidden="true" class="fas fa-magnifying-glass bj-ty-icon bj-search__icon"></i>
  <input class="bj-input" type="search" aria-label="Search items" placeholder="Name or tag" />
  <button type="button" class="bj-search__clear">
    <i aria-hidden="true" class="fas fa-xmark bj-ty-icon"></i>
    <span class="u-v-hidden">Clear search</span>
  </button>
</div>`,
  );

  readonly labelCode = codeExample(
    `<form role="search">
  <bj-form-field label="Search in this workspace">
    <bj-search>
      <input bjInput type="search" name="q" autocomplete="off" />
    </bj-search>
  </bj-form-field>
</form>`,
    `<!-- These styles live in the Angular component -->
<form role="search">
  <div class="bj-form-field">
    <label class="bj-form-field__label" for="q">Search in this workspace</label>
    <div class="bj-search">
      <i aria-hidden="true" class="fas fa-magnifying-glass bj-ty-icon bj-search__icon"></i>
      <input class="bj-input" type="search" id="q" name="q" autocomplete="off" />
      <button type="button" class="bj-search__clear">
        <i aria-hidden="true" class="fas fa-xmark bj-ty-icon"></i>
        <span class="u-v-hidden">Clear search</span>
      </button>
    </div>
  </div>
</form>`,
  );

  readonly valueCode = codeExample(
    `<bj-search>
  <input bjInput type="search" aria-label="Search books" value="Harry Potter" />
</bj-search>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-search">
  <i aria-hidden="true" class="fas fa-magnifying-glass bj-ty-icon bj-search__icon"></i>
  <input class="bj-input" type="search" aria-label="Search books" value="Harry Potter" />
  <button type="button" class="bj-search__clear">
    <i aria-hidden="true" class="fas fa-xmark bj-ty-icon"></i>
    <span class="u-v-hidden">Clear search</span>
  </button>
</div>`,
  );
}
