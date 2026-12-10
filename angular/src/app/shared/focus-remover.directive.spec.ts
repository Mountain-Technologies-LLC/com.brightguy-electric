import { ElementRef } from '@angular/core';
import { FocusRemoverDirective } from './focus-remover.directive';

describe('FocusRemoverDirective', () => {
  it('should create an instance', () => {
    const directive = new FocusRemoverDirective(new ElementRef(document.createElement('div')));
    expect(directive).toBeTruthy();
  });
});
