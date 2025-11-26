import { Component, Input } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { SiteContent } from '../../content/site-content';

@Component({
  selector: 'app-resources',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './resources.component.html',
  styleUrl: './resources.component.scss',
})
export class ResourcesComponent {
  @Input({ required: true }) resources!: SiteContent['resources'];
}
