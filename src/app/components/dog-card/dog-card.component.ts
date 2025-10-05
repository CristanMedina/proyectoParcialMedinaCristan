import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Dog } from '../../interfaces/dog';

@Component({
  selector: 'app-dog-card',
  standalone: true,
  imports: [],
  templateUrl: './dog-card.component.html',
  styleUrl: './dog-card.component.css'
})
export class DogCardComponent {
  @Input() dog!: Dog;

  @Output() dogSelected = new EventEmitter<Dog>();

  selectCard() {
    this.dogSelected.emit(this.dog);
  }
}
