import { Component, ElementRef, ViewChild } from '@angular/core';
import { NgIf } from '@angular/common';
import { HeroComponent } from '../../sections/hero/hero.component';
import { StickyBoardComponent } from '../../sections/sticky-board/sticky-board.component';
import { NeedComponent } from '../../sections/need/need.component';
import { SolutionComponent } from '../../sections/solution/solution.component';
import { ImpactComponent } from '../../sections/impact/impact.component';
import { StoryComponent } from '../../sections/story/story.component';
import { HowItWorksComponent } from '../../sections/how-it-works/how-it-works.component';
import { TrustComponent } from '../../sections/trust/trust.component';
import { TeamComponent } from '../../sections/team/team.component';
import { RoadmapComponent } from '../../sections/roadmap/roadmap.component';
import { UpdatesComponent } from '../../sections/updates/updates.component';
import { JoinComponent } from '../../sections/join/join.component';
import { ResourcesComponent } from '../../sections/resources/resources.component';
import { SiteFooterComponent } from '../../sections/site-footer/site-footer.component';
import { siteContent } from '../../content/site-content';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NgIf,
    HeroComponent,
    StickyBoardComponent,
    NeedComponent,
    SolutionComponent,
    ImpactComponent,
    StoryComponent,
    HowItWorksComponent,
    TrustComponent,
    TeamComponent,
    RoadmapComponent,
    UpdatesComponent,
    JoinComponent,
    ResourcesComponent,
    SiteFooterComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  protected content = siteContent;
  protected showIntroCurtain = true;
  protected experienceActive = false;
  @ViewChild('navSlide') private navSlide?: ElementRef<HTMLElement>;
  @ViewChild('mainSlide') private mainSlide?: ElementRef<HTMLElement>;

  startExperience(): void {
    this.showIntroCurtain = false;
    this.goToNavSlide();
  }

  goToContentSlide(): void {
    this.experienceActive = true;
    this.mainSlide?.nativeElement.scrollIntoView({ behavior: 'smooth', inline: 'start' });
  }

  goToNavSlide(): void {
    this.navSlide?.nativeElement.scrollIntoView({ behavior: 'smooth', inline: 'start' });
  }

  exitExperience(): void {
    this.experienceActive = false;
    this.goToNavSlide();
  }

  handleStickySelect(targetId: string): void {
    if (!targetId) return;
    this.goToContentSlide();
    window.setTimeout(() => this.scrollToSection(targetId), 450);
  }

  scrollToSection(targetId: string): void {
    const section = document.getElementById(targetId);
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
