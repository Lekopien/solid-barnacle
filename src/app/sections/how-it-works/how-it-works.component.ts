import { Component, Input } from '@angular/core';
import { NgFor } from '@angular/common';
import { StepItem } from '../../content/site-content';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [NgFor],
  templateUrl: './how-it-works.component.html',
  styleUrl: './how-it-works.component.scss',
})
export class HowItWorksComponent {
  @Input() heading = 'How it works';
  @Input() note = 'steps, options, dream';
  @Input() steps: StepItem[] = [];
}
