import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs';
import { PrenotazioniAule } from '../models/prenotazioni-aule';

/**
 * Servizio Angular per le operazioni CRUD sulle prenotazioni delle aule scolastiche.
 * Comunica con le API REST /api/v1/reservations per creazione, consultazione,
 * approvazione/rifiuto da parte della presidenza ed eliminazione.
 */
@Injectable({
  providedIn: 'root'
})
export class PrenotazioniService {

  private baseURL = "http://localhost:8080/api/v1";

  constructor(private httpClient: HttpClient) { }
  
  /**
   * Recupera l'elenco completo di tutte le prenotazioni (vista Presidenza).
   */
  getReservationsList(): Observable<PrenotazioniAule[]>{
    return this.httpClient.get<PrenotazioniAule[]>(`${this.baseURL + '/reservations'}`);
  }  

  /**
   * Recupera il dettaglio di una singola prenotazione tramite ID.
   */
  getReservationsById(id: number): Observable<PrenotazioniAule>{
    return this.httpClient.get<PrenotazioniAule>(`${this.baseURL + '/reservation'}/${id}`);
  }
  
  /**
   * Invia una nuova richiesta di prenotazione aula al backend.
   */
  createReservation(reservation: PrenotazioniAule): Observable<Object>{
    return this.httpClient.post(`${this.baseURL + '/reservations'}`, reservation);
  }
  
  /**
   * Aggiorna una prenotazione esistente (es. cambio stato approvazione presidenza).
   */
  updateReservation(id: number, reservation: PrenotazioniAule): Observable<Object>{
    return this.httpClient.put(`${this.baseURL + '/reservation'}/${id}`, reservation);
  }

  /**
   * Elimina una prenotazione tramite ID.
   */
  deleteReservation(id: number): Observable<Object>{
    return this.httpClient.delete(`${this.baseURL + '/reservation'}/${id}`);
  }

  /**
   * Filtra le prenotazioni in base allo stato generale di approvazione.
   */
  getReservationsApproved(idApp: number): Observable<PrenotazioniAule[]>{
		return this.httpClient.get<PrenotazioniAule[]>(`${this.baseURL + '/approved_reservations'}/${idApp}`);
	}

  /**
   * Filtra le prenotazioni in base allo stato di approvazione della presidenza.
   */
  getReservationsApprovedP(idApp: number): Observable<PrenotazioniAule[]>{
		return this.httpClient.get<PrenotazioniAule[]>(`${this.baseURL + '/principal_reservations'}/${idApp}`);
	}

  /**
   * Filtra le prenotazioni in base allo stato di approvazione della segreteria.
   */
  getReservationsApprovedS(idApp: number): Observable<PrenotazioniAule[]>{
		return this.httpClient.get<PrenotazioniAule[]>(`${this.baseURL + '/secretary_reservations'}/${idApp}`);
	}

  /**
   * Recupera tutte le prenotazioni associate a uno specifico docente richiedente.
   */
  getReservationsPerUser(username: string): Observable<PrenotazioniAule[]>{
		return this.httpClient.get<PrenotazioniAule[]>(`${this.baseURL + '/user_reservations'}/${username}`);
	}  
}