import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BjFormFieldComponent, BjInputComponent } from '@twentyninelab/bj-ui-library/ui/bj-form-field';
import { BjPasswordComponent } from './bj-password.component';

@Component({
  imports: [BjFormFieldComponent, BjInputComponent, BjPasswordComponent, ReactiveFormsModule],
  template: `
    <form (submit)="submitted.set(true)">
      <bj-form-field label="Password" error="Too short">
        <bj-password [(isVisible)]="isVisible" [toggleLabel]="toggleLabel()" [classes]="classes()">
          <input bjInput type="password" autocomplete="current-password" [formControl]="password" />
        </bj-password>
      </bj-form-field>
    </form>
  `,
})
class PasswordHostComponent {
  readonly password = new FormControl('secret');
  readonly isVisible = signal(false);
  readonly toggleLabel = signal('Show password');
  readonly classes = signal('');
  readonly submitted = signal(false);
}

describe('BjPasswordComponent', () => {
  let fixture: ComponentFixture<PasswordHostComponent>;
  let host: PasswordHostComponent;
  const input = () => fixture.nativeElement.querySelector('input') as HTMLInputElement;
  const button = () => fixture.nativeElement.querySelector('button') as HTMLButtonElement;
  const icon = () => button().querySelector('i') as HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(PasswordHostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('hides the password by default', () => {
    expect(input().getAttribute('type')).toBe('password');
    expect(button().getAttribute('aria-pressed')).toBe('false');
    expect(icon().classList).toContain('fa-eye');
  });

  it('shows and hides the password without losing the value or sending the form', async () => {
    button().click();
    await fixture.whenStable();

    expect(input().getAttribute('type')).toBe('text');
    expect(input().value).toBe('secret');
    expect(button().getAttribute('aria-pressed')).toBe('true');
    expect(icon().classList).toContain('fa-eye-slash');
    expect(host.isVisible()).toBe(true);
    expect(host.submitted()).toBe(false);

    button().click();
    await fixture.whenStable();

    expect(input().getAttribute('type')).toBe('password');
  });

  it('follows the bound value', async () => {
    host.isVisible.set(true);
    await fixture.whenStable();

    expect(input().getAttribute('type')).toBe('text');
  });

  it('keeps the same name in both states and lets it be translated', async () => {
    expect(button().textContent?.trim()).toBe('Show password');

    host.isVisible.set(true);
    host.toggleLabel.set('Mostra la password');
    await fixture.whenStable();

    expect(button().textContent?.trim()).toBe('Mostra la password');
  });

  it('keeps the password away from spell checkers and automatic capitals', () => {
    expect(input().getAttribute('spellcheck')).toBe('false');
    expect(input().getAttribute('autocapitalize')).toBe('none');
  });

  it('leaves the control linked to the form field and to the form', async () => {
    expect(input().labels?.[0].textContent?.trim()).toBe('Password');
    expect(input().getAttribute('aria-invalid')).toBe('true');
    expect(input().getAttribute('aria-describedby')).toBeTruthy();

    input().value = 'longer secret';
    input().dispatchEvent(new Event('input'));

    expect(host.password.value).toBe('longer secret');
  });

  it('adds the extra classes', async () => {
    host.classes.set('u-mb-xs');
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('bj-password').classList).toContain('u-mb-xs');
    expect(fixture.nativeElement.querySelector('bj-password').classList).toContain('bj-password');
  });
});
