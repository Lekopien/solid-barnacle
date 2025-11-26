import { Component, Input } from '@angular/core';
import { NgClass, NgFor } from '@angular/common';
import { HeroContent } from '../../content/site-content';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [NgFor, NgClass],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  @Input({ required: true }) content!: HeroContent;
  @Input() scribble = 'How do we make the world a healthy space?';
}
