import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiMessageSeverity } from '@twentyninelab/bj-ui-library/models/ui';
import { BjMessageComponent } from './bj-message.component';
import { MESSAGE_ICONS } from './bj-message.utils';

@Component({
  imports: [BjMessageComponent],
  template: `
    <bj-message
      role="alert"
      [severity]="severity()"
      [heading]="heading()"
      [icon]="icon()"
      [iconLabel]="iconLabel()"
      [classes]="classes()"
    >
      Something happened
    </bj-message>
    <bj-message>Static</bj-message>
  `,
})
class MessageHostComponent {
  readonly severity = signal<UiMessageSeverity>('info');
  readonly heading = signal('');
  readonly icon = signal('');
  readonly iconLabel = signal('');
  readonly classes = signal('');
}

describe('BjMessageComponent', () => {
  let fixture: ComponentFixture<MessageHostComponent>;
  let host: MessageHostComponent;
  const messages = () => fixture.nativeElement.querySelectorAll('bj-message') as NodeListOf<HTMLElement>;
  const message = () => messages()[0];
  const icon = () => message().querySelector('i') as HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(MessageHostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('shows the content and keeps the role set by the consumer', () => {
    expect(message().textContent?.trim()).toBe('Something happened');
    expect(message().getAttribute('role')).toBe('alert');
    expect(messages()[1].hasAttribute('role')).toBe(false);
  });

  for (const severity of ['info', 'success', 'warning', 'error'] satisfies UiMessageSeverity[]) {
    it(`adds the class and the icon of ${severity}`, async () => {
      host.severity.set(severity);
      await fixture.whenStable();

      expect(message().classList).toContain(`bj-message--${severity}`);
      for (const className of MESSAGE_ICONS[severity].split(' ')) {
        expect(icon().classList).toContain(className);
      }
    });
  }

  it('replaces the icon of the severity', async () => {
    host.icon.set('fas fa-clock');
    await fixture.whenStable();

    expect(icon().classList).toContain('fa-clock');
    expect(icon().classList).not.toContain('fa-circle-info');
  });

  it('hides the icon from assistive technology unless it has a label', async () => {
    expect(icon().getAttribute('aria-hidden')).toBe('true');

    host.iconLabel.set('Error');
    await fixture.whenStable();

    expect(icon().getAttribute('role')).toBe('img');
    expect(icon().getAttribute('aria-label')).toBe('Error');
  });

  it('shows the heading only when it is set', async () => {
    expect(message().querySelector('strong')).toBeNull();

    host.heading.set('Not saved');
    await fixture.whenStable();

    expect(message().querySelector('strong')?.textContent).toBe('Not saved');
  });

  it('adds the extra classes', async () => {
    host.classes.set('u-w-full');
    await fixture.whenStable();

    expect(message().classList).toContain('u-w-full');
    expect(message().classList).toContain('bj-message');
  });
});
