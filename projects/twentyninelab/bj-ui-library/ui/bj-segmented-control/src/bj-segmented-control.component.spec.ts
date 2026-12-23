import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  BjSegmentedControlComponent,
  SegmentedControlOption,
} from './bj-segmented-control.component';

@Component({
  imports: [BjSegmentedControlComponent, ReactiveFormsModule],
  template: `
    <bj-segmented-control
      label="Days"
      [isLabelHidden]="isLabelHidden()"
      [options]="days"
      [isDisabled]="isDisabled()"
      [classes]="classes()"
      [(value)]="day" />
    <bj-segmented-control label="Type" [options]="types" [formControl]="type" />
  `,
})
class SegmentedControlHostComponent {
  readonly days: SegmentedControlOption<number>[] = [
    { value: 7, label: '7 days' },
    { value: 30, label: '30 days' },
    { value: 90, label: '90 days', isDisabled: true },
  ];
  readonly types: SegmentedControlOption<string>[] = [
    { value: 'home', label: 'Home', icon: 'fas fa-house' },
    { value: 'office', label: 'Office' },
  ];
  readonly day = signal<number | null>(7);
  readonly isLabelHidden = signal(false);
  readonly isDisabled = signal(false);
  readonly classes = signal('');
  readonly type = new FormControl('home');
}

describe('BjSegmentedControlComponent', () => {
  let fixture: ComponentFixture<SegmentedControlHostComponent>;
  let host: SegmentedControlHostComponent;
  const group = (index: number) =>
    fixture.nativeElement.querySelectorAll('bj-segmented-control')[index] as HTMLElement;
  const radios = (index: number) => Array.from(group(index).querySelectorAll('input'));
  const checked = (index: number) => radios(index).map((radio) => radio.checked);

  beforeEach(async () => {
    fixture = TestBed.createComponent(SegmentedControlHostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('is a named group of radio buttons, each with its own label', () => {
    const labelId = group(0).getAttribute('aria-labelledby');

    expect(group(0).getAttribute('role')).toBe('radiogroup');
    expect(group(0).querySelector(`#${labelId}`)?.textContent).toBe('Days');
    expect(radios(0).map((radio) => radio.labels?.[0].textContent?.trim())).toEqual([
      '7 days',
      '30 days',
      '90 days',
    ]);
    expect(group(1).querySelector('i')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('keeps the radio buttons of each group apart', () => {
    expect(new Set(radios(0).map((radio) => radio.name)).size).toBe(1);
    expect(radios(0)[0].name).not.toBe(radios(1)[0].name);
  });

  it('follows the value and updates it', async () => {
    expect(checked(0)).toEqual([true, false, false]);

    radios(0)[1].click();
    expect(host.day()).toBe(30);

    host.day.set(null);
    await fixture.whenStable();
    expect(checked(0)).toEqual([false, false, false]);
  });

  it('works with a form control', async () => {
    expect(checked(1)).toEqual([true, false]);

    radios(1)[1].click();
    expect(host.type.value).toBe('office');
    expect(host.type.dirty).toBe(true);

    group(1).dispatchEvent(new Event('focusout'));
    expect(host.type.touched).toBe(true);

    host.type.setValue('home');
    host.type.disable();
    await fixture.whenStable();
    expect(checked(1)).toEqual([true, false]);
    expect(radios(1).every((radio) => radio.disabled)).toBe(true);
  });

  it('disables one option or the whole group', async () => {
    expect(radios(0).map((radio) => radio.disabled)).toEqual([false, false, true]);

    host.isDisabled.set(true);
    await fixture.whenStable();
    expect(radios(0).every((radio) => radio.disabled)).toBe(true);
    expect(group(0).getAttribute('aria-disabled')).toBe('true');
  });

  it('hides the label visually and adds the extra classes', async () => {
    host.isLabelHidden.set(true);
    host.classes.set('u-mb-xs');
    await fixture.whenStable();

    expect(group(0).querySelector('.bj-segmented-control__label')?.classList).toContain('u-v-hidden');
    expect(group(0).className).toBe('bj-segmented-control u-mb-xs');
  });
});
