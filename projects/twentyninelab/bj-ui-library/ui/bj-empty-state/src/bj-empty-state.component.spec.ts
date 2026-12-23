import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BjEmptyStateComponent } from './bj-empty-state.component';

@Component({
  imports: [BjEmptyStateComponent],
  template: `
    <bj-empty-state
      heading="No items"
      [headingLevel]="level()"
      [message]="message()"
      [icon]="icon()"
      [classes]="classes()"
    >
      @if (hasAction()) {
        <button type="button">Add item</button>
      }
    </bj-empty-state>
  `,
})
class EmptyStateHostComponent {
  readonly level = signal<2 | 3>(2);
  readonly message = signal<string | null>(null);
  readonly icon = signal<string | null>(null);
  readonly classes = signal('');
  readonly hasAction = signal(false);
}

describe('BjEmptyStateComponent', () => {
  let fixture: ComponentFixture<EmptyStateHostComponent>;
  let host: EmptyStateHostComponent;
  const find = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(EmptyStateHostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('exposes the heading with its level', async () => {
    expect(find('[role=heading]').textContent).toBe('No items');
    expect(find('[role=heading]').getAttribute('aria-level')).toBe('2');

    host.level.set(3);
    await fixture.whenStable();

    expect(find('[role=heading]').getAttribute('aria-level')).toBe('3');
  });

  it('shows the message only when it is set', async () => {
    expect(find('p')).toBeNull();

    host.message.set('Add the first one.');
    await fixture.whenStable();

    expect(find('p').textContent).toBe('Add the first one.');
  });

  it('shows a decorative icon only when it is set', async () => {
    expect(find('i')).toBeNull();

    host.icon.set('fas fa-box-open');
    await fixture.whenStable();

    expect(find('i').classList).toContain('fa-box-open');
    expect(find('i').getAttribute('aria-hidden')).toBe('true');
  });

  it('projects the actions and takes no room without them', async () => {
    expect(find('.bj-empty-state__actions').matches(':empty')).toBe(true);

    host.hasAction.set(true);
    await fixture.whenStable();

    expect(find('.bj-empty-state__actions button').textContent).toBe('Add item');
  });

  it('adds the extra classes', async () => {
    host.classes.set('u-w-full');
    await fixture.whenStable();

    expect(find('bj-empty-state').classList).toContain('u-w-full');
    expect(find('bj-empty-state').classList).toContain('bj-empty-state');
  });
});
