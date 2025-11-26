import { Component, Input } from '@angular/core';
import { NgFor } from '@angular/common';
import { StoryBlock } from '../../content/site-content';

@Component({
  selector: 'app-updates',
  standalone: true,
  imports: [NgFor],
  templateUrl: './updates.component.html',
  styleUrl: './updates.component.scss',
})
export class UpdatesComponent {
  @Input() heading = 'Updates';
  @Input() note = 'what is new?';
  @Input() items: StoryBlock[] = [];
}
