import { Component, Input } from '@angular/core';
import { NgFor } from '@angular/common';
import { SiteContent } from '../../content/site-content';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [NgFor],
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.scss',
})
export class SiteFooterComponent {
  @Input() socials: SiteContent['socials'] = [];
  @Input() contactEmail = '';
  @Input() newsletterCta = '';
  @Input() legalNote = '';
}
