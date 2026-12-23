import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  BjBreadcrumbComponent,
  BjBreadcrumbItemComponent,
} from '@twentyninelab/bj-ui-library/ui/bj-breadcrumb';
import { PageComponent } from '../../../domains/_ui/components/page/page.component';
import { ExplanationWrapComponent } from '../../../domains/doc/components/explanationWrap/explanationWrap.doc.component';
import { CodeExampleComponent } from '../../../domains/doc/components/code-example/code-example.component';
import { TableDocComponent } from '../../../domains/doc/components/table/table.doc.component';
import { CardDocComponent } from '../../../domains/doc/components/card/card.doc.component';
import { codeExample } from '../../../domains/doc/models/highlights';
import { TableRow } from '../../../domains/doc/models/documentation';

@Component({
  selector: 'app-breadcrumb-page',
  imports: [
    BjBreadcrumbComponent,
    BjBreadcrumbItemComponent,
    RouterLink,
    PageComponent,
    ExplanationWrapComponent,
    CodeExampleComponent,
    TableDocComponent,
    CardDocComponent,
  ],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss',
})
export class BreadcrumbComponent {
  readonly docTableRow: TableRow[] = [
    {
      property: 'label',
      type: 'string',
      default: `'Breadcrumb'`,
      required: false,
      description: '<code>bj-breadcrumb</code>: name of the navigation.',
    },
    {
      property: 'isCurrent',
      type: 'boolean',
      default: 'false',
      required: false,
      description: '<code>bjBreadcrumbItem</code>: marks the page people are on.',
    },
    {
      property: 'icon',
      type: 'string',
      default: `''`,
      required: false,
      description: '<code>bjBreadcrumbItem</code>: icon classes, for example <code>fas fa-house</code>.',
    },
    {
      property: 'classes',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Extra classes, on both the component and the steps.',
    },
  ];

  readonly overviewCode = codeExample(
    `<bj-breadcrumb>
  <li bjBreadcrumbItem><a routerLink="/">Home</a></li>
  <li bjBreadcrumbItem><a routerLink="/components/button">Components</a></li>
  <li bjBreadcrumbItem isCurrent>Breadcrumb</li>
</bj-breadcrumb>`,
    `<!-- These styles live in the Angular component -->
<nav class="bj-breadcrumb" aria-label="Breadcrumb">
  <ol class="bj-breadcrumb__list">
    <li class="bj-breadcrumb__item">
      <span class="bj-breadcrumb__text"><a href="/">Home</a></span>
    </li>
    <li class="bj-breadcrumb__item">
      <span class="bj-breadcrumb__text"><a href="/components/button">Components</a></span>
    </li>
    <li class="bj-breadcrumb__item">
      <span class="bj-breadcrumb__text" aria-current="page">Breadcrumb</span>
    </li>
  </ol>
</nav>`,
  );

  readonly iconCode = codeExample(
    `<bj-breadcrumb label="Position of the toolbox">
  <li bjBreadcrumbItem icon="fas fa-layer-group"><a routerLink="/">My home</a></li>
  <li bjBreadcrumbItem><a routerLink="/components/button">Garage</a></li>
  <li bjBreadcrumbItem><a routerLink="/components/badge">Metal shelf</a></li>
  <li bjBreadcrumbItem isCurrent>Toolbox</li>
</bj-breadcrumb>`,
    `<!-- These styles live in the Angular component -->
<nav class="bj-breadcrumb" aria-label="Position of the toolbox">
  <ol class="bj-breadcrumb__list">
    <li class="bj-breadcrumb__item">
      <i aria-hidden="true" class="fas fa-layer-group bj-ty-icon"></i>
      <span class="bj-breadcrumb__text"><a href="/">My home</a></span>
    </li>
    <li class="bj-breadcrumb__item">
      <span class="bj-breadcrumb__text"><a href="/components/button">Garage</a></span>
    </li>
    <li class="bj-breadcrumb__item">
      <span class="bj-breadcrumb__text"><a href="/components/badge">Metal shelf</a></span>
    </li>
    <li class="bj-breadcrumb__item">
      <span class="bj-breadcrumb__text" aria-current="page">Toolbox</span>
    </li>
  </ol>
</nav>`,
  );
}
