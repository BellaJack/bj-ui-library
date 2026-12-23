import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiIconSize } from '@twentyninelab/bj-ui-library/models/ui';
import { BjIconComponent } from './bj-icon.component';

describe('BjIconComponent', () => {
  let fixture: ComponentFixture<BjIconComponent>;
  const classNames = () => Array.from(icon().classList).sort();
  const icon = () => fixture.nativeElement.querySelector('i') as HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(BjIconComponent);
    fixture.componentRef.setInput('icon', 'fas fa-lock');
    await fixture.whenStable();
  });

  it('is hidden from assistive technology by default', () => {
    expect(icon().getAttribute('aria-hidden')).toBe('true');
    expect(icon().hasAttribute('role')).toBe(false);
    expect(icon().hasAttribute('aria-label')).toBe(false);
  });

  it('becomes a named image when it has a label', async () => {
    fixture.componentRef.setInput('ariaLabel', 'Private document');
    await fixture.whenStable();

    expect(icon().getAttribute('role')).toBe('img');
    expect(icon().getAttribute('aria-label')).toBe('Private document');
    expect(icon().hasAttribute('aria-hidden')).toBe(false);
  });

  it('combines the icon, extra and size classes', async () => {
    expect(classNames()).toEqual(['bj-ty-icon', 'fa-lock', 'fas']);

    fixture.componentRef.setInput('classes', 'extra');
    await fixture.whenStable();

    expect(classNames()).toEqual(['bj-ty-icon', 'extra', 'fa-lock', 'fas']);
  });

  const sizes: [UiIconSize, string][] = [
    ['extra-small', 'xs'],
    ['small', 'sm'],
    ['medium', 'md'],
    ['large', 'lg'],
    ['extra-large', 'xl'],
    ['xl', 'xl'],
  ];
  for (const [size, abbreviation] of sizes) {
    it(`adds the class of the ${size} size`, async () => {
      fixture.componentRef.setInput('size', size);
      await fixture.whenStable();

      expect(icon().classList).toContain(`bj-ty-icon-${abbreviation}`);
    });
  }
});
