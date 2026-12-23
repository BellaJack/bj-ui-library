import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BjListItemLinkComponent } from './bj-list-item-link.component';
import { BjListItemComponent } from './bj-list-item.component';
import { BjListComponent, ListVariant } from './bj-list.component';

@Component({
  imports: [BjListComponent, BjListItemComponent, BjListItemLinkComponent],
  template: `
    <ul bjList [variant]="variant()" [classes]="classes()">
      <li bjListItem [classes]="classes()">
        <i bjListItemStart class="fas fa-box" aria-hidden="true"></i>
        <a bjListItemLink href="/box">Toolbox</a>
        <span>12 items</span>
        <button bjListItemEnd type="button">Move</button>
      </li>
      <li bjListItem>Shelf</li>
    </ul>
  `,
})
class ListHostComponent {
  readonly variant = signal<ListVariant>('divided');
  readonly classes = signal('');
}

describe('BjListComponent', () => {
  let fixture: ComponentFixture<ListHostComponent>;
  let host: ListHostComponent;
  const list = () => fixture.nativeElement.querySelector('ul') as HTMLElement;
  const items = () => Array.from(list().children) as HTMLElement[];

  beforeEach(async () => {
    fixture = TestBed.createComponent(ListHostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('stays a native list', () => {
    expect(list().getAttribute('role')).toBe('list');
    expect(items().map((item) => item.tagName)).toEqual(['LI', 'LI']);
  });

  it('puts each part in its place', () => {
    const part = (name: string) => items()[0].querySelector(`.bj-list__${name}`);

    expect(part('start')?.querySelector('.fa-box')).not.toBeNull();
    expect(Array.from(part('text')!.children, (child) => child.textContent)).toEqual([
      'Toolbox',
      '12 items',
    ]);
    expect(part('end')?.textContent?.trim()).toBe('Move');
  });

  it('leaves the unused parts empty, so the styles can hide them', () => {
    expect(items()[1].querySelector('.bj-list__start')?.childNodes.length).toBe(0);
    expect(items()[1].querySelector('.bj-list__end')?.childNodes.length).toBe(0);
  });

  it('keeps the name of the link short', () => {
    expect(list().querySelector('a.bj-list__link')?.textContent).toBe('Toolbox');
  });

  it('passes the variant to the elements', async () => {
    expect(list().className).toBe('bj-list bj-list--divided');
    expect(items()[1].className).toBe('bj-list__item bj-list__item--divided');

    host.variant.set('cards');
    host.classes.set('u-mb-xs');
    await fixture.whenStable();

    expect(list().className).toBe('bj-list bj-list--cards u-mb-xs');
    expect(items()[0].className).toBe('bj-list__item bj-list__item--cards u-mb-xs');
  });
});
