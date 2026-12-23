import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BjPageHeaderComponent } from './bj-page-header.component';

@Component({
  imports: [BjPageHeaderComponent],
  template: `
    <bj-page-header [heading]="heading()" [subheading]="subheading()" [classes]="classes()">
      <span bjPageHeaderBefore>Owner</span>
      @if (hasAction()) {
        <button type="button">New container</button>
      }
    </bj-page-header>
    <bj-page-header heading="Section" [headingLevel]="2"></bj-page-header>
  `,
})
class PageHeaderHostComponent {
  readonly heading = signal('Home');
  readonly subheading = signal<string | null>(null);
  readonly classes = signal('');
  readonly hasAction = signal(false);
}

describe('BjPageHeaderComponent', () => {
  let fixture: ComponentFixture<PageHeaderHostComponent>;
  let host: PageHeaderHostComponent;
  const find = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(PageHeaderHostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('exposes the heading at level 1 by default', () => {
    expect(find('[role=heading]').textContent).toBe('Home');
    expect(find('[role=heading]').getAttribute('aria-level')).toBe('1');
  });

  it('takes another heading level', () => {
    const headings = fixture.nativeElement.querySelectorAll('[role=heading]') as NodeListOf<HTMLElement>;

    expect(headings[1].getAttribute('aria-level')).toBe('2');
  });

  it('shows the subheading only when it is set', async () => {
    expect(find('p')).toBeNull();

    host.subheading.set('All your containers');
    await fixture.whenStable();

    expect(find('p').textContent).toBe('All your containers');
  });

  it('puts the marked content above the heading', () => {
    expect(find('.bj-page-header__text').firstElementChild?.textContent).toBe('Owner');
  });

  it('projects the actions and takes no room without them', async () => {
    expect(find('.bj-page-header__actions').matches(':empty')).toBe(true);

    host.hasAction.set(true);
    await fixture.whenStable();

    expect(find('.bj-page-header__actions button').textContent).toBe('New container');
  });

  it('adds the extra classes', async () => {
    host.classes.set('u-mb-0');
    await fixture.whenStable();

    expect(find('bj-page-header').classList).toContain('u-mb-0');
    expect(find('bj-page-header').classList).toContain('bj-page-header');
  });
});
