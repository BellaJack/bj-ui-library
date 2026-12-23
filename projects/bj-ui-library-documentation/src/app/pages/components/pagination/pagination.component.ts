import { Component, signal } from '@angular/core';
import { BjPaginationComponent } from '@twentyninelab/bj-ui-library/ui/bj-pagination';
import { PageComponent } from '../../../domains/_ui/components/page/page.component';
import { ExplanationWrapComponent } from '../../../domains/doc/components/explanationWrap/explanationWrap.doc.component';
import { CodeExampleComponent } from '../../../domains/doc/components/code-example/code-example.component';
import { TableDocComponent } from '../../../domains/doc/components/table/table.doc.component';
import { CardDocComponent } from '../../../domains/doc/components/card/card.doc.component';
import { codeExample } from '../../../domains/doc/models/highlights';
import { TableRow } from '../../../domains/doc/models/documentation';

@Component({
  selector: 'app-pagination-page',
  imports: [
    BjPaginationComponent,
    PageComponent,
    ExplanationWrapComponent,
    CodeExampleComponent,
    TableDocComponent,
    CardDocComponent,
  ],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss',
})
export class PaginationComponent {
  readonly docTableRow: TableRow[] = [
    {
      property: 'total',
      type: 'number',
      default: '-',
      required: true,
      description: 'Number of elements in the whole list.',
    },
    {
      property: 'pageSize',
      type: 'number',
      default: '10',
      required: false,
      description: 'Number of elements in a page.',
    },
    {
      property: 'page (model)',
      type: 'number',
      default: '1',
      required: false,
      description: 'Current page, starting from 1. Supports <code>[(page)]</code>; <code>(pageChange)</code> tells the new page.',
    },
    {
      property: 'siblingCount',
      type: 'number',
      default: '1',
      required: false,
      description: 'Number of pages to show on each side of the current one.',
    },
    {
      property: 'label',
      type: 'string',
      default: `'Pagination'`,
      required: false,
      description: 'Name of the navigation.',
    },
    {
      property: 'previousLabel',
      type: 'string',
      default: `'Previous page'`,
      required: false,
      description: 'Name of the previous button.',
    },
    {
      property: 'nextLabel',
      type: 'string',
      default: `'Next page'`,
      required: false,
      description: 'Name of the next button.',
    },
    {
      property: 'pageLabel',
      type: 'string',
      default: `'Page'`,
      required: false,
      description: 'Read before the number of each page.',
    },
    {
      property: 'classes',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Extra classes for the component.',
    },
  ];

  readonly page = signal(5);

  readonly overviewCode = codeExample(
    `<bj-pagination [total]="120" [(page)]="page" />`,
    `<!-- These styles live in the Angular component -->
<nav class="bj-pagination" aria-label="Pagination">
  <ul class="bj-pagination__list">
    <li>
      <button type="button" class="bj-pagination__button" aria-label="Previous page">
        <i aria-hidden="true" class="fas fa-chevron-left bj-ty-icon"></i>
      </button>
    </li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 1">1</button></li>
    <li class="bj-pagination__gap" aria-hidden="true">…</li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 4">4</button></li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 5" aria-current="page">5</button></li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 6">6</button></li>
    <li class="bj-pagination__gap" aria-hidden="true">…</li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 12">12</button></li>
    <li>
      <button type="button" class="bj-pagination__button" aria-label="Next page">
        <i aria-hidden="true" class="fas fa-chevron-right bj-ty-icon"></i>
      </button>
    </li>
  </ul>
</nav>`,
  );

  readonly fewCode = codeExample(
    `<bj-pagination label="Pages of the archive" [total]="45" [pageSize]="15" />`,
    `<!-- These styles live in the Angular component -->
<nav class="bj-pagination" aria-label="Pages of the archive">
  <ul class="bj-pagination__list">
    <li>
      <button type="button" class="bj-pagination__button" aria-label="Previous page" aria-disabled="true">
        <i aria-hidden="true" class="fas fa-chevron-left bj-ty-icon"></i>
      </button>
    </li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 1" aria-current="page">1</button></li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 2">2</button></li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 3">3</button></li>
    <li>
      <button type="button" class="bj-pagination__button" aria-label="Next page">
        <i aria-hidden="true" class="fas fa-chevron-right bj-ty-icon"></i>
      </button>
    </li>
  </ul>
</nav>`,
  );

  readonly siblingsCode = codeExample(
    `<bj-pagination label="Pages of the catalogue" [total]="200" [page]="10" [siblingCount]="2" />`,
    `<!-- These styles live in the Angular component -->
<nav class="bj-pagination" aria-label="Pages of the catalogue">
  <ul class="bj-pagination__list">
    <li>
      <button type="button" class="bj-pagination__button" aria-label="Previous page">
        <i aria-hidden="true" class="fas fa-chevron-left bj-ty-icon"></i>
      </button>
    </li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 1">1</button></li>
    <li class="bj-pagination__gap" aria-hidden="true">…</li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 8">8</button></li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 9">9</button></li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 10" aria-current="page">10</button></li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 11">11</button></li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 12">12</button></li>
    <li class="bj-pagination__gap" aria-hidden="true">…</li>
    <li><button type="button" class="bj-pagination__button" aria-label="Page 20">20</button></li>
    <li>
      <button type="button" class="bj-pagination__button" aria-label="Next page">
        <i aria-hidden="true" class="fas fa-chevron-right bj-ty-icon"></i>
      </button>
    </li>
  </ul>
</nav>`,
  );
}
