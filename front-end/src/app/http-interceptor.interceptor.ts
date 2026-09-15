import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpHeaders,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from './services/auth.service';

/**
 * Interceptor per l'autenticazione
 * Allega l'header 'Authorization: Bearer <token>' a tutte le richieste
 * verso il backend
 */
@Injectable()
export class HttpInterceptorInterceptor implements HttpInterceptor {

  constructor(private authService: AuthService) { }

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (this.authService.isUserSignedin() && this.authService.getToken()) {
      const request = req.clone({
          headers: new HttpHeaders({
              'Authorization': this.authService.getToken()
          })
      });
      return next.handle(request).pipe(
        catchError(err => {
          if(err instanceof HttpErrorResponse && err.status === 401) {
            this.authService.signout();
          }
          return throwError(err);
        })
      );
    }
    return next.handle(req);
  }
}