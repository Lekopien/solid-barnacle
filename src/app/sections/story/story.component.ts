import { Component, Input } from '@angular/core';
import { NgFor } from '@angular/common';
import { StoryBlock } from '../../content/site-content';

@Component({
  selector: 'app-story',
  standalone: true,
  imports: [NgFor],
  templateUrl: './story.component.html',
  styleUrl: './story.component.scss',
})
export class StoryComponent {
  @Input() heading = 'Story';
  @Input() note = 'origin of the innovation';
  @Input() items: StoryBlock[] = [];
}
