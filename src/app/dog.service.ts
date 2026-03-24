import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { BaseDataCachingService } from './base-data-caching.service';

@Injectable({ providedIn: 'root' })
export class DogService {
  private readonly API = 'https://dogg.ceo/api/breeds/image/random';

  constructor(private http: HttpClient, private cachingService: BaseDataCachingService) {}

  getRandomDogImage(): Observable<string> {
    return this.cachingService.getData(this.API, true).pipe(
        map(resp => resp.message)
    );
  }
}
