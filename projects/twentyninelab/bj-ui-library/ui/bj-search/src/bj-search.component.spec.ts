import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BjInputComponent } from '@twentyninelab/bj-ui-library/ui/bj-form-field';
import { BjSearchComponent } from './bj-search.component';

@Component({
  imports: [BjInputComponent, BjSearchComponent, ReactiveFormsModule],
  template: `
    <bj-search [clearLabel]="clearLabel()" [classes]="classes()" (cleared)="cleared.set(true)">
      <input bjInput type="search" aria-label="Search items" [formControl]="term" />
    </bj-search>
    <bj-search>
      <input bjInput type="search" aria-label="Search books" placeholder="Title or author" />
    </bj-search>
  `,
})
class SearchHostComponent {
  readonly term = new FormControl('lamp');
  readonly clearLabel = signal('Clear search');
  readonly classes = signal('');
  readonly cleared = signal(false);
}

describe('BjSearchComponent', () => {
  let fixture: ComponentFixture<SearchHostComponent>;
  let host: SearchHostComponent;
  const search = () => fixture.nativeElement.querySelector('bj-search') as HTMLElement;
  const inputs = () => fixture.nativeElement.querySelectorAll('input') as NodeListOf<HTMLInputElement>;
  const button = () => search().querySelector('button') as HTMLButtonElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(SearchHostComponent);
    host = fixture.componentInstance;
    document.body.append(fixture.nativeElement);
    await fixture.whenStable();
  });

  afterEach(() => fixture.nativeElement.remove());

  it('has a decorative icon and a named button', async () => {
    expect(search().querySelector('.bj-search__icon i')?.getAttribute('aria-hidden')).toBe('true');
    expect(button().textContent?.trim()).toBe('Clear search');

    host.clearLabel.set('Svuota la ricerca');
    await fixture.whenStable();

    expect(button().textContent?.trim()).toBe('Svuota la ricerca');
  });

  it('clears the control, updates the form and gives the focus back', () => {
    button().click();

    expect(inputs()[0].value).toBe('');
    expect(host.term.value).toBe('');
    expect(document.activeElement).toBe(inputs()[0]);
    expect(host.cleared()).toBe(true);
  });

  it('adds a placeholder only when there is none', () => {
    expect(inputs()[0].getAttribute('placeholder')).toBe(' ');
    expect(inputs()[1].getAttribute('placeholder')).toBe('Title or author');
  });

  it('adds the extra classes', async () => {
    host.classes.set('u-mb-xs');
    await fixture.whenStable();

    expect(search().classList).toContain('u-mb-xs');
    expect(search().classList).toContain('bj-search');
  });
});
