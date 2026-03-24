import { Component } from '@angular/core';
import { DogService } from './dog.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'DogGenerator';
  imageUrl?: string;

  constructor(private dogService: DogService) {}

  fetchDog() {
    this.dogService.getRandomDogImage().subscribe({
      next: url => this.imageUrl = url,
      error: (err) => {
        console.error("Ultimate error, " + err);
        this.imageUrl = err;
      }
    });
  }
}
