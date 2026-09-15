import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Request } from '../models/request';
import { ActivatedRoute, Router } from '@angular/router';

/**
 * Servizio Angular dedicato all'autenticazione e alla gestione della sessione lato client.
 * Gestisce le chiamate agli endpoint /signin e /signup e salva username, token JWT
 * e ruolo applicativo nel sessionStorage del browser.
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {

	private baseUrl = 'http://localhost:8080/';

	constructor(private route: ActivatedRoute, private router: Router, private http: HttpClient) { }

	/**
	 * Invia le credenziali al backend e memorizza nel sessionStorage utente, token Bearer e ruolo.
	 */
	signin(request: Request): Observable<any> {
		return this.http.post<any>(this.baseUrl + 'signin', request, {headers: new HttpHeaders({ 'Content-Type': 'application/json' })}).pipe(map((resp) => {
			sessionStorage.setItem('user', request.username);
			sessionStorage.setItem('token', 'Bearer ' + resp.token);
			sessionStorage.setItem('role', resp.roles);
			console.log(resp.roles);
			window.location.reload()

			return resp;
		}));
	}

	/**
	 * Registra un nuovo utente nel sistema inviando i dati anagrafici al backend.
	 */
	signup(request: Request): Observable<any> {
		return this.http.post<any>(this.baseUrl + 'signup', request, {headers: new HttpHeaders({ 'Content-Type': 'application/json' }), responseType: 'text' as 'json'}).pipe(map((resp) => {                                                         
			return resp;
		}));
	}

	/**
	 * Effettua il logout rimuovendo i dati di sessione e reindirizzando alla pagina di login.
	 */
	signout() {
		sessionStorage.removeItem('user');
		sessionStorage.removeItem('token');

		this.router.navigateByUrl('signin');
		window.location.reload()

	}

	/**
	 * Verifica se l'utente corrente dispone di un token JWT attivo in sessione.
	 */
	isUserSignedin() {
		return sessionStorage.getItem('token') !== null;
	}

	/**
	 * Restituisce lo username dell'utente autenticato.
	 */
	getSignedinUser() {
		return sessionStorage.getItem('user') as string;
	}

	/**
	 * Recupera il token JWT completo (prefisso Bearer incluso) dal sessionStorage.
	 */
	getToken() {
		let token = sessionStorage.getItem('token') as string;
		return token;
	}  
}