import { Component, Input } from '@angular/core';
import { NgFor } from '@angular/common';
import { StoryBlock } from '../../content/site-content';

@Component({
  selector: 'app-impact',
  standalone: true,
  imports: [NgFor],
  templateUrl: './impact.component.html',
  styleUrl: './impact.component.scss',
})
export class ImpactComponent {
  @Input() heading = 'Impact';
  @Input() note = 'lives + systems + trust';
  @Input() items: StoryBlock[] = [];
}
