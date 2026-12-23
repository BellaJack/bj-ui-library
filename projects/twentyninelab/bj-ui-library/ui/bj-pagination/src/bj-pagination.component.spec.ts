import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BjPaginationComponent } from './bj-pagination.component';
import { paginationItems } from './bj-pagination.utils';

@Component({
  imports: [BjPaginationComponent],
  template: `
    <bj-pagination
      label="Pagine dei risultati"
      previousLabel="Pagina precedente"
      nextLabel="Pagina successiva"
      pageLabel="Pagina"
      [total]="total()"
      [pageSize]="10"
      [classes]="classes()"
      [(page)]="page" />
  `,
})
class PaginationHostComponent {
  readonly total = signal(120);
  readonly page = signal(1);
  readonly classes = signal('');
}

const pages = (page: number, pageCount: number, siblingCount = 1) =>
  paginationItems(page, pageCount, siblingCount)
    .map((item) => item.page ?? '…')
    .join(' ');

describe('paginationItems', () => {
  it('shows every page when they fit', () => {
    expect(pages(1, 1)).toBe('1');
    expect(pages(4, 7)).toBe('1 2 3 4 5 6 7');
  });

  it('keeps the same number of items on every page', () => {
    expect(pages(1, 12)).toBe('1 2 3 4 5 … 12');
    expect(pages(4, 12)).toBe('1 2 3 4 5 … 12');
    expect(pages(5, 12)).toBe('1 … 4 5 6 … 12');
    expect(pages(8, 12)).toBe('1 … 7 8 9 … 12');
    expect(pages(9, 12)).toBe('1 … 8 9 10 11 12');
    expect(pages(12, 12)).toBe('1 … 8 9 10 11 12');
  });

  it('follows the number of siblings', () => {
    expect(pages(6, 12, 0)).toBe('1 … 6 … 12');
    expect(pages(6, 12, 2)).toBe('1 … 4 5 6 7 8 … 12');
  });
});

describe('BjPaginationComponent', () => {
  let fixture: ComponentFixture<PaginationHostComponent>;
  let host: PaginationHostComponent;
  const element = () => fixture.nativeElement.querySelector('bj-pagination') as HTMLElement;
  const button = (name: string) =>
    element().querySelector(`button[aria-label="${name}"]`) as HTMLButtonElement;
  const current = () => element().querySelector('[aria-current="page"]')?.textContent?.trim();

  beforeEach(async () => {
    fixture = TestBed.createComponent(PaginationHostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('is a named navigation with one current page', () => {
    expect(element().querySelector('nav')?.getAttribute('aria-label')).toBe('Pagine dei risultati');
    expect(element().querySelectorAll('[aria-current]').length).toBe(1);
    expect(current()).toBe('1');
  });

  it('changes page from the numbers and from the arrows', async () => {
    button('Pagina 5').click();
    await fixture.whenStable();
    expect(host.page()).toBe(5);
    expect(current()).toBe('5');

    button('Pagina successiva').click();
    await fixture.whenStable();
    expect(host.page()).toBe(6);

    button('Pagina precedente').click();
    await fixture.whenStable();
    expect(host.page()).toBe(5);
  });

  it('stops at both ends without disabling the focused button', async () => {
    const previous = button('Pagina precedente');
    expect(previous.getAttribute('aria-disabled')).toBe('true');
    expect(previous.disabled).toBe(false);
    previous.click();
    expect(host.page()).toBe(1);

    host.page.set(12);
    await fixture.whenStable();
    expect(previous.hasAttribute('aria-disabled')).toBe(false);
    button('Pagina successiva').click();
    expect(host.page()).toBe(12);
  });

  it('falls back to the last page when the list gets shorter', async () => {
    host.page.set(12);
    host.total.set(25);
    await fixture.whenStable();

    expect(current()).toBe('3');
    button('Pagina precedente').click();
    expect(host.page()).toBe(2);
  });

  it('keeps one gap on each side in a narrow space', async () => {
    // What is left without the hidden pages, with the pages that turn into a gap
    const compact = async (page: number) => {
      host.page.set(page);
      await fixture.whenStable();
      return Array.from(element().querySelectorAll('li'))
        .slice(1, -1)
        .filter((item) => !item.classList.contains('bj-pagination__compact-hidden'))
        .map((item) =>
          item.classList.contains('bj-pagination__compact-gap') ? '…' : item.textContent?.trim(),
        )
        .join(' ');
    };

    expect(await compact(1)).toBe('1 … 12');
    expect(await compact(2)).toBe('1 2 … 12');
    expect(await compact(4)).toBe('1 … 4 … 12');
    expect(await compact(6)).toBe('1 … 6 … 12');
    expect(await compact(10)).toBe('1 … 10 … 12');
    expect(await compact(11)).toBe('1 … 11 12');
    expect(await compact(12)).toBe('1 … 12');

    host.total.set(30);
    expect(await compact(1)).toBe('1 … 3');
    expect(await compact(2)).toBe('1 2 3');
  });

  it('shows nothing with one page or no elements', async () => {
    for (const total of [10, 0]) {
      host.total.set(total);
      await fixture.whenStable();
      expect(element().querySelector('nav')).toBeNull();
    }
  });

  it('adds the extra classes', async () => {
    host.classes.set('u-mb-xs');
    await fixture.whenStable();

    expect(element().className).toBe('bj-pagination u-mb-xs');
  });
});
