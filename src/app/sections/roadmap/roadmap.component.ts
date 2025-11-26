import { Component, Input } from '@angular/core';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { Milestone } from '../../content/site-content';

@Component({
  selector: 'app-roadmap',
  standalone: true,
  imports: [NgFor, NgIf, NgClass],
  templateUrl: './roadmap.component.html',
  styleUrl: './roadmap.component.scss',
})
export class RoadmapComponent {
  @Input({ required: true }) milestones: Milestone[] = [];
  protected activeIndex = 0;

  get activeMilestone(): Milestone | undefined {
    return this.milestones?.[this.activeIndex];
  }

  setActive(index: number): void {
    this.activeIndex = index;
  }

  trackByLabel = (_: number, milestone: Milestone) => milestone.label;
}
