import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs';
import { Utenti } from '../models/utenti';
import { map } from 'rxjs/operators';

/**
 * Servizio Angular per la gestione anagrafica degli utenti del sistema.
 * Espone i metodi per consultare, creare, aggiornare ed eliminare profili docente e presidenza.
 */
@Injectable({
  providedIn: 'root'
})
export class UtentiService {

  private baseURL = "http://localhost:8080/api/v1";

  constructor(private httpClient: HttpClient) { }
  
  /**
   * Restituisce l'elenco completo degli utenti registrati.
   */
  getUsersList(): Observable<Utenti[]>{
    return this.httpClient.get<Utenti[]>(`${this.baseURL + '/utenti'}`);
  }  

  /**
   * Recupera i dettagli di un singolo utente tramite il suo username.
   */
  getUtentiById(username: string): Observable<Utenti>{
    return this.httpClient.get<Utenti>(`${this.baseURL + '/utenti'}/${username}`);
  }
  
  /**
   * Crea un nuovo profilo utente sul database.
   */
  createUser(utente: Utenti): Observable<Object>{
    return this.httpClient.post(`${this.baseURL + '/utenti'}`, utente);
  }
  
  /**
   * Aggiorna i dati anagrafici e le credenziali di un utente esistente.
   */
  updateUtenti(username: string, utente: Utenti): Observable<Object>{
    return this.httpClient.put(`${this.baseURL + '/utenti'}`, utente);
  }

  /**
   * Verifica l'accesso all'endpoint riservato al ruolo amministratore.
   */
  getByAdminRole(): Observable<any>{
		return this.httpClient.get<any>(this.baseURL + '/greet/admin', {responseType: 'text' as 'json'}).pipe(map((resp) => {
			return resp;
		}));
	}
  
  /**
   * Elimina definitivamente un utente dal sistema tramite username.
   */
  deleteUtenti(username: string): Observable<Object>{
    return this.httpClient.delete(`${this.baseURL + '/utenti'}/${username}`);
  }  
}