import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BjSkeletonComponent } from './bj-skeleton.component';

describe('BjSkeletonComponent', () => {
  let fixture: ComponentFixture<BjSkeletonComponent>;
  const element = () => fixture.nativeElement as HTMLElement;

  const set = async (inputs: Record<string, string>) => {
    for (const [name, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(name, value);
    }
    await fixture.whenStable();
  };

  beforeEach(async () => {
    fixture = TestBed.createComponent(BjSkeletonComponent);
    await fixture.whenStable();
  });

  it('is hidden from assistive technology', () => {
    expect(element().getAttribute('aria-hidden')).toBe('true');
  });

  it('fills the row and is one line high by default', () => {
    expect(element().style.inlineSize).toBe('100%');
    expect(element().style.blockSize).toBe('1rem');
  });

  it('takes the given size', async () => {
    await set({ width: '10rem', height: '3.5rem' });

    expect(element().style.inlineSize).toBe('10rem');
    expect(element().style.blockSize).toBe('3.5rem');
  });

  it('makes a circle as wide as it is high, unless it has a width', async () => {
    await set({ shape: 'circle', height: '3rem' });

    expect(element().classList).toContain('bj-skeleton--circle');
    expect(element().style.inlineSize).toBe('3rem');

    await set({ width: '4rem' });

    expect(element().style.inlineSize).toBe('4rem');
  });

  it('adds the extra classes', async () => {
    await set({ classes: 'u-mb-xs' });

    expect(element().classList).toContain('bj-skeleton');
    expect(element().classList).toContain('u-mb-xs');
  });
});
