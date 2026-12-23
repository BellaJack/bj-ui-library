import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BjBreadcrumbItemComponent } from './bj-breadcrumb-item.component';
import { BjBreadcrumbComponent } from './bj-breadcrumb.component';

@Component({
  imports: [BjBreadcrumbComponent, BjBreadcrumbItemComponent],
  template: `
    <bj-breadcrumb [label]="label()" [classes]="classes()">
      <li bjBreadcrumbItem icon="fas fa-house"><a href="/home">Home</a></li>
      @for (step of steps(); track step) {
        <li bjBreadcrumbItem [classes]="classes()"><a href="/step">{{ step }}</a></li>
      }
      <li bjBreadcrumbItem isCurrent>Lamp</li>
    </bj-breadcrumb>
  `,
})
class BreadcrumbHostComponent {
  readonly label = signal('Breadcrumb');
  readonly classes = signal('');
  readonly steps = signal(['Garage']);
}

describe('BjBreadcrumbComponent', () => {
  let fixture: ComponentFixture<BreadcrumbHostComponent>;
  let host: BreadcrumbHostComponent;
  const element = () => fixture.nativeElement.querySelector('bj-breadcrumb') as HTMLElement;
  const items = () => Array.from(element().querySelectorAll('nav > ol > li'));

  beforeEach(async () => {
    fixture = TestBed.createComponent(BreadcrumbHostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('is a named navigation with an ordered list', async () => {
    expect(element().querySelector('nav')?.getAttribute('aria-label')).toBe('Breadcrumb');
    expect(items().map((item) => item.textContent?.trim())).toEqual(['Home', 'Garage', 'Lamp']);

    host.label.set('Percorso');
    await fixture.whenStable();
    expect(element().querySelector('nav')?.getAttribute('aria-label')).toBe('Percorso');
  });

  it('marks only the current page', () => {
    const current = element().querySelectorAll('[aria-current="page"]');

    expect(current.length).toBe(1);
    expect(current[0].textContent?.trim()).toBe('Lamp');
  });

  it('hides the icon from assistive technology', () => {
    expect(element().querySelectorAll('i').length).toBe(1);
    expect(items()[0].querySelector('i')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('follows the steps and the extra classes', async () => {
    host.steps.set(['Garage', 'Shelf']);
    host.classes.set('u-mb-xs');
    await fixture.whenStable();

    expect(items().length).toBe(4);
    expect(element().className).toBe('bj-breadcrumb u-mb-xs');
    expect(items()[2].className).toBe('bj-breadcrumb__item u-mb-xs');
  });
});
