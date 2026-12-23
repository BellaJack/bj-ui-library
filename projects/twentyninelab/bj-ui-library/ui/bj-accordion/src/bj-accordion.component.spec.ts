import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BjAccordionComponent } from './bj-accordion.component';

@Component({
  imports: [BjAccordionComponent],
  template: `
    <bj-accordion
      id="shipping"
      buttonLabel="Shipping details"
      [(open)]="open"
      [disabled]="disabled()"
      [headingLevel]="headingLevel()"
      (statusChanges)="statuses.push($event)"
    >
      <p accordionContent>Two working days.</p>
    </bj-accordion>
    <bj-accordion id="empty">
      <span accordionButton>Custom button</span>
    </bj-accordion>
  `,
})
class AccordionHostComponent {
  readonly open = signal<boolean | undefined>(undefined);
  readonly disabled = signal(false);
  readonly headingLevel = signal<2 | 3 | null>(null);
  readonly statuses: boolean[] = [];
}

describe('BjAccordionComponent', () => {
  let fixture: ComponentFixture<AccordionHostComponent>;
  let host: AccordionHostComponent;
  const byId = (id: string) => fixture.nativeElement.querySelector(`#${id}`) as HTMLElement;
  const button = () => byId('accordion-btn-shipping') as HTMLButtonElement;
  const content = () => byId('accordion-content-shipping');

  beforeEach(async () => {
    fixture = TestBed.createComponent(AccordionHostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('links the button and the content region', () => {
    expect(button().textContent?.trim()).toBe('Shipping details');
    expect(button().getAttribute('aria-controls')).toBe(content().id);
    expect(content().getAttribute('role')).toBe('region');
    expect(content().getAttribute('aria-labelledby')).toBe(button().id);
  });

  it('starts closed, out of reach and without emitting', () => {
    expect(button().getAttribute('aria-expanded')).toBe('false');
    expect(content().getAttribute('aria-hidden')).toBe('true');
    expect(content().hasAttribute('inert')).toBe(true);
    expect(host.statuses).toEqual([]);
  });

  it('opens and closes on click', async () => {
    button().click();
    await fixture.whenStable();

    expect(host.open()).toBe(true);
    expect(button().getAttribute('aria-expanded')).toBe('true');
    expect(content().getAttribute('aria-hidden')).toBe('false');
    expect(content().hasAttribute('inert')).toBe(false);
    expect(content().classList).toContain('bj-accordion__content--open');

    button().click();
    await fixture.whenStable();

    expect(host.open()).toBe(false);
    expect(content().hasAttribute('inert')).toBe(true);
    expect(content().classList).not.toContain('bj-accordion__content--open');
    expect(host.statuses).toEqual([true, false]);
  });

  it('follows the state set from outside', async () => {
    host.open.set(true);
    await fixture.whenStable();

    expect(button().getAttribute('aria-expanded')).toBe('true');
    expect(host.statuses).toEqual([true]);
  });

  it('does not open when disabled', async () => {
    host.disabled.set(true);
    await fixture.whenStable();
    button().click();
    await fixture.whenStable();

    expect(button().disabled).toBe(true);
    expect(button().getAttribute('aria-expanded')).toBe('false');
  });

  it('exposes the button as a heading only when a level is set', async () => {
    const heading = button().parentElement as HTMLElement;
    expect(heading.hasAttribute('role')).toBe(false);
    expect(heading.hasAttribute('aria-level')).toBe(false);

    host.headingLevel.set(3);
    await fixture.whenStable();

    expect(heading.getAttribute('role')).toBe('heading');
    expect(heading.getAttribute('aria-level')).toBe('3');
  });

  it('replaces the default button content and has no placeholder content', () => {
    expect(byId('accordion-btn-empty').textContent?.trim()).toBe('Custom button');
    expect(byId('accordion-content-empty').textContent?.trim()).toBe('');
  });
});
