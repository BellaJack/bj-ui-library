import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AvatarComponent, AvatarSize } from './bj-avatar.component';

describe('AvatarComponent', () => {
  let fixture: ComponentFixture<AvatarComponent>;
  const avatar = () => fixture.nativeElement as HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(AvatarComponent);
    fixture.componentRef.setInput('userName', 'Ada Lovelace');
    await fixture.whenStable();
  });

  it('shows the first two characters of the name', () => {
    expect(avatar().textContent?.trim()).toBe('Ad');
  });

  it('exposes the full name as an image label', () => {
    expect(avatar().getAttribute('role')).toBe('img');
    expect(avatar().getAttribute('aria-label')).toBe('Ada Lovelace');
  });

  it('trims the name', async () => {
    fixture.componentRef.setInput('userName', '  Grace Hopper ');
    await fixture.whenStable();

    expect(avatar().textContent?.trim()).toBe('Gr');
    expect(avatar().getAttribute('aria-label')).toBe('Grace Hopper');
  });

  it('does not expose an image without a name', async () => {
    fixture.componentRef.setInput('userName', ' ');
    await fixture.whenStable();

    expect(avatar().hasAttribute('role')).toBe(false);
    expect(avatar().hasAttribute('aria-label')).toBe(false);
  });

  for (const size of ['small', 'large', 'extra-large'] satisfies AvatarSize[]) {
    it(`adds the class of the ${size} size`, async () => {
      fixture.componentRef.setInput('size', size);
      await fixture.whenStable();

      expect(avatar().className).toBe(`bj-avatar bj-avatar--${size}`);
    });
  }

  it('adds the square class only for the square shape', async () => {
    expect(avatar().className).toBe('bj-avatar');

    fixture.componentRef.setInput('shape', 'square');
    await fixture.whenStable();

    expect(avatar().className).toBe('bj-avatar bj-avatar--square');
  });
});
