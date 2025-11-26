import { Component, Input } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { SiteContent } from '../../content/site-content';

@Component({
  selector: 'app-trust',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './trust.component.html',
  styleUrl: './trust.component.scss',
})
export class TrustComponent {
  @Input({ required: true }) trust!: SiteContent['trustSignals'];
}
