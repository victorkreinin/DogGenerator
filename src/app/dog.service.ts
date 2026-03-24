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
  private readonly API = 'https://dog.ceo/api/breeds/image/random';

  constructor(private http: HttpClient, private cachingService: BaseDataCachingService) {}

  getRandomDogImage(): Observable<string> {
    return this.cachingService.getData(this.API, true).pipe(
        map(resp => resp.message),
        catchError(error => {
            console.error(error);
             throw new Error(error);
            //return throwError(() => of(this.errorImgUrl)); // Pass it up to the caller
        })
    );
  }
}
