import { Component } from '@angular/core';
import { DogListComponent } from "../dog-list/dog-list.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [DogListComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
