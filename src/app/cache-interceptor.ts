import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse
} from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { tap, shareReplay, catchError } from 'rxjs/operators';

@Injectable()
export class CacheInterceptor implements HttpInterceptor {

  private cache = new Map<string, HttpResponse<any>>();
  private inFlight = new Map<string, Observable<HttpEvent<any>>>();

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    // Only cache GET requests
    if (req.method !== 'GET') {
      return next.handle(req);
    }

    const key = req.urlWithParams;

    // ✅ Return cached response
    if (this.cache.has(key)) {
      return of(this.cache.get(key)!.clone());
    }

    // ✅ Reuse in-flight request
    if (this.inFlight.has(key)) {
      return this.inFlight.get(key)!;
    }

    const request$ = next.handle(req).pipe(
      tap(event => {
        if (event instanceof HttpResponse) {
          this.cache.set(key, event.clone());
        }
      }),
      shareReplay(1),
      catchError(err => {
            console.error('Fetch failed', err);
            // Optionally clear cache for this URL if it was a partial failure
            this.cache.delete(key); 
            return throwError(() => err); // Pass it up to the caller
      })
    );

    this.inFlight.set(key, request$);

    return request$;
  }
}