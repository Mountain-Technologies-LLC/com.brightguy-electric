import { Component, ElementRef, HostListener, input, Renderer2 } from '@angular/core';
import { Schema } from '../../../schema';
import { NavbarComponent } from "./navbar/navbar.component";

@Component({
  selector: 'app-header',
  imports: [NavbarComponent],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  schema = input<Schema>();

  constructor(
    private el: ElementRef,
    private renderer: Renderer2) { }

  @HostListener('window:scroll', ['$event'])
  onScroll(event: Event): void {
    if (event.target instanceof Document
      && event.target.scrollingElement instanceof Element
      && event.target.scrollingElement.scrollTop > 0)
    {
      this.renderer.addClass(this.el.nativeElement, 'shadow-md');
      this.renderer.addClass(this.el.nativeElement, 'shadow-neutral/5');
    }
    else
    {
      this.renderer.removeClass(this.el.nativeElement, 'shadow-md');
      this.renderer.removeClass(this.el.nativeElement, 'shadow-neutral/5');
    }
  }
}
