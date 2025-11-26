import { Component, Input } from '@angular/core';
import { NgFor } from '@angular/common';
import { StoryBlock } from '../../content/site-content';

@Component({
  selector: 'app-solution',
  standalone: true,
  imports: [NgFor],
  templateUrl: './solution.component.html',
  styleUrl: './solution.component.scss',
})
export class SolutionComponent {
  @Input() heading = 'The Solution';
  @Input() note = 'balloon × straw';
  @Input() items: StoryBlock[] = [];
}
