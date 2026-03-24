import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { BaseDataCachingService } from './base-data-caching.service';

interface DogApiResponse {
  message: string;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class DogService {
  private readonly API = 'https://dogg.ceo/api/breeds/image/random';
  private errorImgUrl = 'https://img.icons8.com/color/48/error--v1.png';

  constructor(private http: HttpClient, private cachingService: BaseDataCachingService) {}

  getRandomDogImage(): Observable<string> {
    return this.cachingService.getData(this.API, true).pipe(
        map(resp => resp.message),
        catchError(error => {
            console.error(error);
            return throwError(() => of(this.errorImgUrl)); // Pass it up to the caller
        })
    );
  }
}
