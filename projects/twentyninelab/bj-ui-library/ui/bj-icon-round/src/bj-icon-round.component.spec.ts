import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiIconColor } from '@twentyninelab/bj-ui-library/models/ui';
import { BjIconRoundComponent, BjIconRoundSize } from './bj-icon-round.component';

describe('BjIconRoundComponent', () => {
  let fixture: ComponentFixture<BjIconRoundComponent>;
  const circle = () => fixture.nativeElement.querySelector('.bj-round-icon') as HTMLElement;
  const icon = () => circle().querySelector('i') as HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(BjIconRoundComponent);
    fixture.componentRef.setInput('icon', 'fas fa-check');
    await fixture.whenStable();
  });

  it('is hidden from assistive technology by default', () => {
    expect(circle().getAttribute('aria-hidden')).toBe('true');
    expect(circle().hasAttribute('role')).toBe(false);
    expect(circle().hasAttribute('aria-label')).toBe(false);
  });

  it('becomes a single named image when it has a label', async () => {
    fixture.componentRef.setInput('ariaLabel', 'Completed');
    await fixture.whenStable();

    expect(circle().getAttribute('role')).toBe('img');
    expect(circle().getAttribute('aria-label')).toBe('Completed');
    expect(circle().hasAttribute('aria-hidden')).toBe(false);
    expect(icon().getAttribute('aria-hidden')).toBe('true');
  });

  const sizes: [BjIconRoundSize, string, string][] = [
    ['extra-small', 'bj-round-icon--xs', 'bj-ty-icon-xs'],
    ['small', 'bj-round-icon--sm', 'bj-ty-icon-xs'],
    ['medium', 'bj-round-icon--md', 'bj-ty-icon-md'],
    ['large', 'bj-round-icon--lg', 'bj-ty-icon-lg'],
    ['extra-large', 'bj-round-icon--xl', 'bj-ty-icon-xl'],
  ];
  for (const [size, circleClass, iconClass] of sizes) {
    it(`sizes the circle and the icon for ${size}`, async () => {
      fixture.componentRef.setInput('size', size);
      await fixture.whenStable();

      expect(circle().classList).toContain(circleClass);
      expect(icon().classList).toContain(iconClass);
    });
  }

  const colors: [UiIconColor, string][] = [
    ['default', 'bj-bg-gray-600'],
    ['success', 'bj-bg-status-success'],
    ['warning', 'bj-bg-status-warning'],
    ['error', 'bj-bg-status-error'],
    ['gray-dark', 'bj-bg-gray-800'],
  ];
  for (const [color, backgroundClass] of colors) {
    it(`adds the background of the ${color} color`, async () => {
      fixture.componentRef.setInput('color', color);
      await fixture.whenStable();

      expect(Array.from(circle().classList).sort()).toEqual([backgroundClass, 'bj-round-icon'].sort());
    });
  }

  it('applies the extra classes and the inline style', async () => {
    fixture.componentRef.setInput('classes', 'extra');
    fixture.componentRef.setInput('style', 'opacity: 0.5');
    await fixture.whenStable();

    expect(circle().classList).toContain('extra');
    expect(circle().style.opacity).toBe('0.5');
  });
});
