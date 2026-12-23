import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiBadgeSeverity, UiRadius } from '@twentyninelab/bj-ui-library/models/ui';
import { BjBadgeComponent } from './bj-badge.component';

@Component({
  imports: [BjBadgeComponent],
  template: `
    <bj-badge
      [backgroundColor]="backgroundColor()"
      [classes]="classes()"
      [contentClass]="contentClass()"
      [iconPosition]="iconPosition()"
      [radius]="radius()"
      [severity]="severity()"
      [size]="size()"
      [style]="style()"
      [variant]="variant()"
    >
      Verified
      <i badgeIcon aria-hidden="true"></i>
    </bj-badge>
  `,
})
class BadgeHostComponent {
  readonly backgroundColor = signal('bj-bg-gray-300');
  readonly classes = signal('');
  readonly contentClass = signal('');
  readonly iconPosition = signal<'left' | 'right'>('left');
  readonly radius = signal<UiRadius>('small');
  readonly severity = signal<UiBadgeSeverity | null>(null);
  readonly size = signal('');
  readonly style = signal('');
  readonly variant = signal('');
}

describe('BjBadgeComponent', () => {
  let fixture: ComponentFixture<BadgeHostComponent>;
  let host: BadgeHostComponent;
  const classNames = () => Array.from(badge().classList).sort();
  const badge = () => fixture.nativeElement.querySelector('.bj-badge') as HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(BadgeHostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('exposes its text as plain content, after the icon', () => {
    expect(badge().textContent?.trim()).toBe('Verified');
    expect(badge().hasAttribute('role')).toBe(false);
    expect(badge().firstElementChild?.tagName).toBe('I');
  });

  it('has the default classes and no inline style', () => {
    expect(classNames()).toEqual(['bj-badge', 'bj-bg-gray-300', 'bj-radius-xxs']);
    expect(badge().hasAttribute('style')).toBe(false);
  });

  const sizes: [string, string[]][] = [
    ['small', ['bj-badge--small']],
    ['large', ['bj-badge--large']],
    ['full', ['u-w-full', 'bj-justify-center']],
  ];
  for (const [size, classes] of sizes) {
    it(`adds the classes of the ${size} size`, async () => {
      host.size.set(size);
      await fixture.whenStable();

      for (const className of classes) {
        expect(badge().classList).toContain(className);
      }
    });
  }

  for (const severity of ['info', 'success', 'warning', 'error'] satisfies UiBadgeSeverity[]) {
    it(`replaces the background with the colors of ${severity}`, async () => {
      host.severity.set(severity);
      await fixture.whenStable();

      expect(classNames()).toEqual(['bj-badge', `bj-badge--severity-${severity}`, 'bj-radius-xxs']);
    });
  }

  it('changes the radius', async () => {
    host.radius.set('pills');
    await fixture.whenStable();

    expect(badge().classList).toContain('bj-radius-round');
    expect(badge().classList).not.toContain('bj-radius-xxs');
  });

  it('moves the icon to the right', async () => {
    host.iconPosition.set('right');
    await fixture.whenStable();

    expect(badge().classList).toContain('bj-badge--icon-right');
  });

  it('applies the background, variant, extra classes and inline style', async () => {
    host.backgroundColor.set('bj-bg-status-success');
    host.variant.set('beta');
    host.classes.set('one');
    host.contentClass.set('two');
    host.style.set('opacity: 0.5');
    await fixture.whenStable();

    expect(classNames()).toEqual([
      'bj-badge',
      'bj-badge--beta',
      'bj-bg-status-success',
      'bj-radius-xxs',
      'one',
      'two',
    ]);
    expect(badge().style.opacity).toBe('0.5');
  });
});
