import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';
import { SiteContent } from '../../content/site-content';

@Component({
  selector: 'app-join',
  standalone: true,
  imports: [NgIf],
  templateUrl: './join.component.html',
  styleUrl: './join.component.scss',
})
export class JoinComponent {
  @Input({ required: true }) join!: SiteContent['join'];
}
