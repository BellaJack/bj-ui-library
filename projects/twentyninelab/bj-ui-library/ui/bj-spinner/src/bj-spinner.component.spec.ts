import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BjSpinnerComponent } from './bj-spinner.component';

describe('BjSpinnerComponent', () => {
  let fixture: ComponentFixture<BjSpinnerComponent>;
  const element = () => fixture.nativeElement as HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(BjSpinnerComponent);
    await fixture.whenStable();
  });

  it('is a status with a text and a decorative circle', async () => {
    expect(element().getAttribute('role')).toBe('status');
    expect(element().textContent?.trim()).toBe('Loading');
    expect(element().querySelector('.bj-spinner__circle')?.getAttribute('aria-hidden')).toBe('true');

    fixture.componentRef.setInput('label', 'Caricamento');
    await fixture.whenStable();
    expect(element().textContent?.trim()).toBe('Caricamento');
  });

  it('keeps the text when it is hidden', async () => {
    expect(element().querySelector('.u-v-hidden')).toBeNull();

    fixture.componentRef.setInput('isLabelHidden', true);
    await fixture.whenStable();
    expect(element().querySelector('.u-v-hidden')?.textContent).toBe('Loading');
  });

  it('adds the classes of the size and the extra ones', async () => {
    expect(element().className).toBe('bj-spinner bj-spinner--md');

    fixture.componentRef.setInput('size', 'lg');
    fixture.componentRef.setInput('classes', 'u-mb-xs');
    await fixture.whenStable();
    expect(element().className).toBe('bj-spinner bj-spinner--lg u-mb-xs');
  });
});
