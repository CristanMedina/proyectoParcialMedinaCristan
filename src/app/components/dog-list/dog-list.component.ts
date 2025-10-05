import { Component, inject, OnInit } from '@angular/core';
import { DogService } from '../../services/dog-service.service';
import { Dog } from '../../interfaces/dog';
import { DogDetailComponent } from "../dog-detail/dog-detail.component";
import { DogCardComponent } from '../dog-card/dog-card.component';

@Component({
  selector: 'app-dog-list',
  standalone: true,
  imports: [DogDetailComponent, DogCardComponent],
  templateUrl: './dog-list.component.html',
  styleUrl: './dog-list.component.css'
})
export class DogListComponent implements OnInit {
  dogService = inject(DogService);
  dogs: Dog[] = [];
  selectedDog!: Dog;

  ngOnInit() {
    this.dogs = this.dogService.getDog();
    if (this.dogs.length > 0) {
      this.selectedDog = this.dogs[0];
    }
  }

  onDogSelected(dog: Dog) {
    this.selectedDog = dog;
  }
}
