import { Component, HostListener, Input } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { SiteContent, TeamMember } from '../../content/site-content';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './team.component.html',
  styleUrl: './team.component.scss',
})
export class TeamComponent {
  @Input({ required: true }) team: SiteContent['team'] = [];
  protected isPanelOpen = false;
  protected activeIndex = 0;

  get activeMember(): TeamMember | undefined {
    return this.team?.[this.activeIndex];
  }

  openMember(index: number): void {
    this.activeIndex = index;
    this.isPanelOpen = true;
  }

  closePanel(): void {
    this.isPanelOpen = false;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closePanel();
  }

  next(step: 1 | -1): void {
    if (!this.team?.length) {
      return;
    }
    this.activeIndex = (this.activeIndex + step + this.team.length) % this.team.length;
  }

  trackByName = (_: number, member: TeamMember) => member.name;
}
