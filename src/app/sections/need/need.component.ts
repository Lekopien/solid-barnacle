import { Component, Input } from '@angular/core';
import { NgFor } from '@angular/common';
import { StoryBlock } from '../../content/site-content';

@Component({
  selector: 'app-need',
  standalone: true,
  imports: [NgFor],
  templateUrl: './need.component.html',
  styleUrl: './need.component.scss',
})
export class NeedComponent {
  @Input() heading = 'The Need';
  @Input() note = 'why it matters';
  @Input() items: StoryBlock[] = [];
}
