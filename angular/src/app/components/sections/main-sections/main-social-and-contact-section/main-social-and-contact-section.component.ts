import { Component, input } from '@angular/core';
import { MainSocialAndContactSection } from '../../../../../schema';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-main-social-and-contact-section',
  imports: [RouterLink],
  templateUrl: './main-social-and-contact-section.component.html',
})
export class MainSocialAndContactSectionComponent {
  mainSocialAndContactSection = input<MainSocialAndContactSection>();
}
