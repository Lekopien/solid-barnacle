import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass, NgIf } from '@angular/common';

@Component({
  selector: 'app-sticky-card',
  standalone: true,
  imports: [NgClass, NgIf],
  templateUrl: './sticky-card.component.html',
  styleUrl: './sticky-card.component.scss',
})
export class StickyCardComponent {
  @Input({ required: true }) label!: string;
  @Input() caption = '';
  @Input() targetId?: string;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() tilt: 'left' | 'right' | 'none' = 'none';
  @Output() cardSelected = new EventEmitter<string>();

  handleClick(event: Event): void {
    event.preventDefault();
    if (this.targetId) {
      this.cardSelected.emit(this.targetId);
    }
  }
}
