import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BjButtonComponent } from '@twentyninelab/bj-ui-library/ui/bj-button';
import { BjIconComponent } from '@twentyninelab/bj-ui-library/ui/bj-icon';
import {
  BjListComponent,
  BjListItemComponent,
  BjListItemLinkComponent,
} from '@twentyninelab/bj-ui-library/ui/bj-list';
import { PageComponent } from '../../../domains/_ui/components/page/page.component';
import { ExplanationWrapComponent } from '../../../domains/doc/components/explanationWrap/explanationWrap.doc.component';
import { CodeExampleComponent } from '../../../domains/doc/components/code-example/code-example.component';
import { TableDocComponent } from '../../../domains/doc/components/table/table.doc.component';
import { CardDocComponent } from '../../../domains/doc/components/card/card.doc.component';
import { codeExample } from '../../../domains/doc/models/highlights';
import { TableRow } from '../../../domains/doc/models/documentation';

@Component({
  selector: 'app-list-page',
  imports: [
    BjButtonComponent,
    BjIconComponent,
    BjListComponent,
    BjListItemComponent,
    BjListItemLinkComponent,
    RouterLink,
    PageComponent,
    ExplanationWrapComponent,
    CodeExampleComponent,
    TableDocComponent,
    CardDocComponent,
  ],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent {
  readonly docTableRow: TableRow[] = [
    {
      property: 'variant',
      type: `'divided' | 'cards'`,
      default: `'divided'`,
      required: false,
      description: '<code>bjList</code>: one element per row, or as many as they fit side by side.',
    },
    {
      property: 'classes',
      type: 'string',
      default: `''`,
      required: false,
      description: '<code>bjList</code> and <code>bjListItem</code>: extra classes.',
    },
  ];

  readonly overviewCode = codeExample(
    `<ul bjList>
  <li bjListItem>
    <bj-icon bjListItemStart icon="fas fa-box"></bj-icon>
    <a bjListItemLink routerLink="/components/icon">Toolbox</a>
    <span class="bj-ty-small">Garage, metal shelf</span>
  </li>
  <li bjListItem>
    <bj-icon bjListItemStart icon="fas fa-box"></bj-icon>
    <a bjListItemLink routerLink="/components/badge">Winter clothes</a>
    <span class="bj-ty-small">Bedroom, wardrobe</span>
  </li>
</ul>`,
    `<!-- These styles live in the Angular component -->
<ul class="bj-list bj-list--divided" role="list">
  <li class="bj-list__item bj-list__item--divided">
    <div class="bj-list__start"><i aria-hidden="true" class="fas fa-box bj-ty-icon"></i></div>
    <div class="bj-list__text">
      <a class="bj-list__link" href="/components/icon">Toolbox</a>
      <span class="bj-ty-small">Garage, metal shelf</span>
    </div>
  </li>
  <li class="bj-list__item bj-list__item--divided">
    <div class="bj-list__start"><i aria-hidden="true" class="fas fa-box bj-ty-icon"></i></div>
    <div class="bj-list__text">
      <a class="bj-list__link" href="/components/badge">Winter clothes</a>
      <span class="bj-ty-small">Bedroom, wardrobe</span>
    </div>
  </li>
</ul>`,
  );

  readonly actionsCode = codeExample(
    `<ul bjList>
  <li bjListItem>
    <bj-icon bjListItemStart icon="fas fa-book"></bj-icon>
    <strong>Old lamp</strong>
    <span class="bj-ty-small">Deleted yesterday</span>
    <bj-button bjListItemEnd variant="outline" ariaLabel="Restore Old lamp">Restore</bj-button>
  </li>
  <li bjListItem>
    <bj-icon bjListItemStart icon="fas fa-book"></bj-icon>
    <strong>Blue suitcase</strong>
    <span class="bj-ty-small">Deleted 3 days ago</span>
    <bj-button bjListItemEnd variant="outline" ariaLabel="Restore Blue suitcase">Restore</bj-button>
  </li>
</ul>`,
    `<!-- These styles live in the Angular component -->
<ul class="bj-list bj-list--divided" role="list">
  <li class="bj-list__item bj-list__item--divided">
    <div class="bj-list__start"><i aria-hidden="true" class="fas fa-book bj-ty-icon"></i></div>
    <div class="bj-list__text">
      <strong>Old lamp</strong>
      <span class="bj-ty-small">Deleted yesterday</span>
    </div>
    <div class="bj-list__end">
      <button type="button" class="bj-btn bj-btn-outline bj-btn-primary">
        <span aria-hidden="true">Restore</span>
        <span class="u-v-hidden">Restore Old lamp</span>
      </button>
    </div>
  </li>
  <li class="bj-list__item bj-list__item--divided">
    <div class="bj-list__start"><i aria-hidden="true" class="fas fa-book bj-ty-icon"></i></div>
    <div class="bj-list__text">
      <strong>Blue suitcase</strong>
      <span class="bj-ty-small">Deleted 3 days ago</span>
    </div>
    <div class="bj-list__end">
      <button type="button" class="bj-btn bj-btn-outline bj-btn-primary">
        <span aria-hidden="true">Restore</span>
        <span class="u-v-hidden">Restore Blue suitcase</span>
      </button>
    </div>
  </li>
</ul>`,
  );

  readonly cardsCode = codeExample(
    `<ul bjList variant="cards">
  <li bjListItem>
    <bj-icon bjListItemStart icon="fas fa-warehouse"></bj-icon>
    <a bjListItemLink routerLink="/components/icon">Garage</a>
    <span class="bj-ty-small">24 items</span>
    <bj-button bjListItemEnd variant="outline" ariaLabel="Edit Garage">Edit</bj-button>
  </li>
  <li bjListItem>
    <bj-icon bjListItemStart icon="fas fa-couch"></bj-icon>
    <a bjListItemLink routerLink="/components/badge">Living room</a>
    <span class="bj-ty-small">8 items</span>
    <bj-button bjListItemEnd variant="outline" ariaLabel="Edit Living room">Edit</bj-button>
  </li>
  <li bjListItem>
    <bj-icon bjListItemStart icon="fas fa-bed"></bj-icon>
    <a bjListItemLink routerLink="/components/button">Bedroom</a>
    <span class="bj-ty-small">15 items</span>
    <bj-button bjListItemEnd variant="outline" ariaLabel="Edit Bedroom">Edit</bj-button>
  </li>
</ul>`,
    `<!-- These styles live in the Angular component -->
<ul class="bj-list bj-list--cards" role="list">
  <li class="bj-list__item bj-list__item--cards">
    <div class="bj-list__start"><i aria-hidden="true" class="fas fa-warehouse bj-ty-icon"></i></div>
    <div class="bj-list__text">
      <a class="bj-list__link" href="/components/icon">Garage</a>
      <span class="bj-ty-small">24 items</span>
    </div>
    <div class="bj-list__end">
      <button type="button" class="bj-btn bj-btn-outline bj-btn-primary">
        <span aria-hidden="true">Edit</span>
        <span class="u-v-hidden">Edit Garage</span>
      </button>
    </div>
  </li>
  <li class="bj-list__item bj-list__item--cards">
    <div class="bj-list__start"><i aria-hidden="true" class="fas fa-couch bj-ty-icon"></i></div>
    <div class="bj-list__text">
      <a class="bj-list__link" href="/components/badge">Living room</a>
      <span class="bj-ty-small">8 items</span>
    </div>
    <div class="bj-list__end">
      <button type="button" class="bj-btn bj-btn-outline bj-btn-primary">
        <span aria-hidden="true">Edit</span>
        <span class="u-v-hidden">Edit Living room</span>
      </button>
    </div>
  </li>
  <li class="bj-list__item bj-list__item--cards">
    <div class="bj-list__start"><i aria-hidden="true" class="fas fa-bed bj-ty-icon"></i></div>
    <div class="bj-list__text">
      <a class="bj-list__link" href="/components/button">Bedroom</a>
      <span class="bj-ty-small">15 items</span>
    </div>
    <div class="bj-list__end">
      <button type="button" class="bj-btn bj-btn-outline bj-btn-primary">
        <span aria-hidden="true">Edit</span>
        <span class="u-v-hidden">Edit Bedroom</span>
      </button>
    </div>
  </li>
</ul>`,
  );
}
