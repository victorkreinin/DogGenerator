import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, EMPTY, tap, of, catchError, throwError, map, finalize, shareReplay } from "rxjs";
import { DogResponse } from "./dog.model";

@Injectable({
  providedIn: 'root'
})
export class BaseDataCachingService {
    constructor(private http: HttpClient) {}

    resultCache = new Map<string, Observable<any>>();

    getData(url: string, useCache: boolean = true, forceRefresh: boolean = false): Observable<any> {
        if (forceRefresh) {
            this.resultCache.delete(url);
        }

        if (useCache && this.resultCache.has(url)) {
            return of(this.resultCache.get(url));
        } 

        const request$ = this.http.get<any>(url).pipe(
         //   tap(resp => this.resultCache.set(url, resp.message)),
         //   map(resp => resp.message),
        //    finalize(() => this.inFlight.delete(url)),
            shareReplay(1),
            catchError(err => {
                console.error('Fetch failed', err);
                this.resultCache.delete(url); 
                return throwError(() => err); // Pass it up to the caller
            })
        );

        if (useCache) {
            this.resultCache.set(url, request$);
        }
        return request$;
    }
}