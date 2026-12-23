import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BjSwitchComponent } from './bj-switch.component';

@Component({
  imports: [BjSwitchComponent, ReactiveFormsModule],
  template: `
    <bj-switch
      label="Only unread"
      [isLabelHidden]="isLabelHidden()"
      [isDisabled]="isDisabled()"
      [classes]="classes()"
      [(isChecked)]="isOn" />
    <bj-switch label="Email" [formControl]="email" />
  `,
})
class SwitchHostComponent {
  readonly isOn = signal(false);
  readonly isLabelHidden = signal(false);
  readonly isDisabled = signal(false);
  readonly classes = signal('');
  readonly email = new FormControl(true);
}

describe('BjSwitchComponent', () => {
  let fixture: ComponentFixture<SwitchHostComponent>;
  let host: SwitchHostComponent;
  const element = (index: number) =>
    fixture.nativeElement.querySelectorAll('bj-switch')[index] as HTMLElement;
  const control = (index: number) => element(index).querySelector('input') as HTMLInputElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(SwitchHostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('is a native checkbox with the switch role and a label', async () => {
    expect(control(0).type).toBe('checkbox');
    expect(control(0).getAttribute('role')).toBe('switch');
    expect(control(0).labels?.[0].textContent?.trim()).toBe('Only unread');

    host.isLabelHidden.set(true);
    await fixture.whenStable();
    expect(control(0).labels?.[0].querySelector('.u-v-hidden')?.textContent).toBe('Only unread');
  });

  it('follows the state and updates it', async () => {
    control(0).click();
    expect(host.isOn()).toBe(true);

    await fixture.whenStable();
    host.isOn.set(false);
    await fixture.whenStable();
    expect(control(0).checked).toBe(false);
  });

  it('works with a form control', async () => {
    expect(control(1).checked).toBe(true);

    control(1).click();
    expect(host.email.value).toBe(false);
    expect(host.email.dirty).toBe(true);

    control(1).dispatchEvent(new Event('blur'));
    expect(host.email.touched).toBe(true);

    // The form refuses the change before the view is updated
    host.email.setValue(true);
    host.email.disable();
    await fixture.whenStable();
    expect(control(1).checked).toBe(true);
    expect(control(1).disabled).toBe(true);

    host.email.setValue(null);
    await fixture.whenStable();
    expect(control(1).checked).toBe(false);
  });

  it('can be disabled and takes the extra classes', async () => {
    host.isDisabled.set(true);
    host.classes.set('u-mb-xs');
    await fixture.whenStable();

    expect(control(0).disabled).toBe(true);
    expect(element(0).className).toBe('bj-switch u-mb-xs');
  });
});
