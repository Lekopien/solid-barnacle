import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { NgFor } from '@angular/common';
import { StickyCardComponent } from '../../components/sticky-card/sticky-card.component';
import { StickyCardData } from '../../content/site-content';

@Component({
  selector: 'app-sticky-board',
  standalone: true,
  imports: [NgFor, StickyCardComponent],
  templateUrl: './sticky-board.component.html',
  styleUrl: './sticky-board.component.scss',
})
export class StickyBoardComponent implements OnChanges {
  @Input() cards: StickyCardData[] = [];
  @Input() socials: { label: string; href: string }[] = [];
  @Input() verticalText = 'still brainstorming';
  @Output() cardSelect = new EventEmitter<string>();
  decoratedCards: (StickyCardData & {
    tilt: 'left' | 'right' | 'none';
    size: 'sm' | 'md' | 'lg';
  })[] = [];

  ngOnChanges(): void {
    this.decoratedCards = (this.cards ?? []).map((card, index) => ({
      ...card,
      tilt: index % 4 === 0 ? 'left' : index % 4 === 3 ? 'right' : 'none',
      size: index < 4 ? 'lg' : 'md',
    }));
  }

  trackByLabel = (_: number, card: StickyCardData) => card.label;

  onCardSelect(targetId: string): void {
    this.cardSelect.emit(targetId);
  }
}
