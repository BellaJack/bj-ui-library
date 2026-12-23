import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BjFormFieldComponent } from './bj-form-field.component';
import { BjInputComponent } from './bj-input.component';

@Component({
  imports: [BjFormFieldComponent, BjInputComponent, ReactiveFormsModule],
  template: `
    <bj-form-field class="first" label="Name" [labelNote]="note()" [hint]="hint()" [error]="error()">
      <input bjInput type="text" [formControl]="name" />
    </bj-form-field>
    <bj-form-field class="second" label="Notes" hint="Be brief">
      <textarea bjInput id="notes" aria-describedby="extra"></textarea>
    </bj-form-field>
    <bj-form-field class="third" label="Date" controlId="date" error="Pick a date" #date="bjFormField">
      <select [id]="date.id()" [attr.aria-describedby]="date.describedBy()"></select>
    </bj-form-field>
    <input bjInput class="alone" id="alone" [isInvalid]="isInvalid()" />
  `,
})
class FormHostComponent {
  readonly name = new FormControl('Ada');
  readonly note = signal('');
  readonly hint = signal('');
  readonly error = signal<string | string[] | null>(null);
  readonly isInvalid = signal(false);
}

describe('BjFormFieldComponent', () => {
  let fixture: ComponentFixture<FormHostComponent>;
  let host: FormHostComponent;
  const query = <T extends HTMLElement>(selector: string) =>
    fixture.nativeElement.querySelector(selector) as T;
  const input = () => query<HTMLInputElement>('.first input');
  const textById = (id: string) => query(`#${id}`)?.textContent?.trim();

  beforeEach(async () => {
    fixture = TestBed.createComponent(FormHostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('labels the control with a generated id', () => {
    expect(input().id).toMatch(/^bj-form-field-\d+$/);
    expect(input().labels?.[0].textContent?.trim()).toBe('Name');
  });

  it('adds the note to the label', async () => {
    host.note.set('(optional)');
    await fixture.whenStable();

    expect(input().labels?.[0].textContent?.replace(/\s+/g, ' ').trim()).toBe('Name (optional)');
  });

  it('has no description and is valid by default', () => {
    expect(input().hasAttribute('aria-describedby')).toBe(false);
    expect(input().hasAttribute('aria-invalid')).toBe(false);
  });

  it('describes the control with the hint and the error', async () => {
    host.hint.set('As on your ID');
    host.error.set('The name is required');
    await fixture.whenStable();

    const ids = input().getAttribute('aria-describedby')?.split(' ') ?? [];
    expect(ids.map(textById)).toEqual(['As on your ID', 'The name is required']);
    expect(input().getAttribute('aria-invalid')).toBe('true');
  });

  it('shows every error and goes back to valid without them', async () => {
    host.error.set(['Too short', 'Digits only']);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.first p').length).toBe(2);

    host.error.set([]);
    await fixture.whenStable();
    expect(input().hasAttribute('aria-invalid')).toBe(false);
    expect(query('.first .bj-form-field__error')).toBeNull();
  });

  it('announces errors through a live region that is always in the page', () => {
    expect(query('.first [aria-live="polite"]')).not.toBeNull();
  });

  it('keeps the id and the description set on the control', () => {
    const textarea = query<HTMLTextAreaElement>('.second textarea');

    expect(textarea.id).toBe('notes');
    expect(textarea.labels?.[0].textContent?.trim()).toBe('Notes');
    expect(textarea.getAttribute('aria-describedby')).toBe('extra notes-hint');
  });

  it('works with a control that is not a bjInput', () => {
    const select = query<HTMLSelectElement>('.third select');

    expect(select.labels?.[0].textContent?.trim()).toBe('Date');
    expect(select.getAttribute('aria-describedby')).toBe('date-error');
  });

  it('keeps working with Angular forms', async () => {
    expect(input().value).toBe('Ada');

    input().value = 'Grace';
    input().dispatchEvent(new Event('input'));

    expect(host.name.value).toBe('Grace');
  });

  it('can be used without a field', async () => {
    const alone = query<HTMLInputElement>('.alone');
    expect(alone.id).toBe('alone');
    expect(alone.classList).toContain('bj-input');
    expect(alone.hasAttribute('aria-invalid')).toBe(false);

    host.isInvalid.set(true);
    await fixture.whenStable();
    expect(alone.getAttribute('aria-invalid')).toBe('true');
  });
});
