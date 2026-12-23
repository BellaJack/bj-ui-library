import { Component } from '@angular/core';
import { BjSkeletonComponent } from '@twentyninelab/bj-ui-library/ui/bj-skeleton';
import { PageComponent } from '../../../domains/_ui/components/page/page.component';
import { ExplanationWrapComponent } from '../../../domains/doc/components/explanationWrap/explanationWrap.doc.component';
import { CodeExampleComponent } from '../../../domains/doc/components/code-example/code-example.component';
import { TableDocComponent } from '../../../domains/doc/components/table/table.doc.component';
import { CardDocComponent } from '../../../domains/doc/components/card/card.doc.component';
import { codeExample } from '../../../domains/doc/models/highlights';
import { TableRow } from '../../../domains/doc/models/documentation';

@Component({
  selector: 'app-skeleton-page',
  imports: [
    BjSkeletonComponent,
    PageComponent,
    ExplanationWrapComponent,
    CodeExampleComponent,
    TableDocComponent,
    CardDocComponent,
  ],
  templateUrl: './skeleton.component.html',
  styleUrl: './skeleton.component.scss',
})
export class SkeletonComponent {
  readonly docTableRow: TableRow[] = [
    {
      property: 'width',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Any CSS length. Without it the default shape fills the row and a circle is as wide as it is high.',
    },
    {
      property: 'height',
      type: 'string',
      default: `'1rem'`,
      required: false,
      description: 'Any CSS length.',
    },
    {
      property: 'shape',
      type: `'default' | 'circle'`,
      default: `'default'`,
      required: false,
      description: 'Rectangle with rounded corners, or circle.',
    },
    {
      property: 'classes',
      type: 'string',
      default: `''`,
      required: false,
      description: 'Extra classes for the skeleton.',
    },
  ];

  readonly overviewCode = codeExample(
    `<bj-skeleton height="3.5rem"></bj-skeleton>`,
    `<!-- These styles live in the Angular component -->
<div aria-hidden="true" class="bj-skeleton" style="inline-size: 100%; block-size: 3.5rem"></div>`,
  );

  readonly listCode = codeExample(
    `<p role="status" class="u-v-hidden">Loading containers</p>
<div class="bj-grid bj-gap-small">
  <bj-skeleton height="3.5rem"></bj-skeleton>
  <bj-skeleton height="3.5rem"></bj-skeleton>
  <bj-skeleton height="3.5rem"></bj-skeleton>
</div>`,
    `<!-- These styles live in the Angular component -->
<p role="status" class="u-v-hidden">Loading containers</p>
<div class="bj-grid bj-gap-small">
  <div aria-hidden="true" class="bj-skeleton" style="inline-size: 100%; block-size: 3.5rem"></div>
  <div aria-hidden="true" class="bj-skeleton" style="inline-size: 100%; block-size: 3.5rem"></div>
  <div aria-hidden="true" class="bj-skeleton" style="inline-size: 100%; block-size: 3.5rem"></div>
</div>`,
  );

  readonly shapesCode = codeExample(
    `<div class="bj-flex bj-gap-small">
  <bj-skeleton shape="circle" height="3rem"></bj-skeleton>
  <div class="bj-grid bj-gap-small" style="flex: 1">
    <bj-skeleton width="min(14rem, 100%)"></bj-skeleton>
    <bj-skeleton width="min(8rem, 100%)"></bj-skeleton>
  </div>
</div>`,
    `<!-- These styles live in the Angular component -->
<div class="bj-flex bj-gap-small">
  <div aria-hidden="true" class="bj-skeleton bj-skeleton--circle" style="inline-size: 3rem; block-size: 3rem"></div>
  <div class="bj-grid bj-gap-small" style="flex: 1">
    <div aria-hidden="true" class="bj-skeleton" style="inline-size: min(14rem, 100%); block-size: 1rem"></div>
    <div aria-hidden="true" class="bj-skeleton" style="inline-size: min(8rem, 100%); block-size: 1rem"></div>
  </div>
</div>`,
  );
}
