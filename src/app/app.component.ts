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
  errorMessage?: string;
  private readonly ERROR_ICON_URL = 'https://img.icons8.com/color/48/error--v1.png';

  constructor(private dogService: DogService) {}

  fetchDog() {
    this.errorMessage = undefined;
    this.imageUrl = undefined;

    this.dogService.getRandomDogImage().subscribe({
      next: url => this.imageUrl = url,
      error: (err) => {
        console.error("Fetch dog image failed:", err);
        this.imageUrl = this.ERROR_ICON_URL;
        this.errorMessage = 'Failed to fetch a dog image. Displaying error icon instead.';
      }
    });
  }
}
