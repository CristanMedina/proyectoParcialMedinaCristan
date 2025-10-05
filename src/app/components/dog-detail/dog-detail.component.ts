import { Component, Input } from '@angular/core';
import { Dog } from '../../interfaces/dog';

@Component({
  selector: 'app-dog-detail',
  standalone: true,
  imports: [],
  templateUrl: './dog-detail.component.html',
  styleUrl: './dog-detail.component.css'
})
export class DogDetailComponent {
    @Input()
    dog!: Dog;
}
