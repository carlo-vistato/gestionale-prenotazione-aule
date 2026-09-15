import { Component, OnInit } from '@angular/core';
import { PrenotazioniAule } from '../../models/prenotazioni-aule'
import { PrenotazioniService } from '../../services/prenotazioni.service';
import { Router } from '@angular/router';
import {formatDate} from '@angular/common';

/**
 * Componente principale per la visualizzazione tabellare delle prenotazioni.
 * Adatta dinamicamente i dati in base al ruolo salvato in sessione:
 * - ROLE_ADMIN (Presidenza): visualizza tutte le richieste dell'istituto e può gestirle.
 * - ROLE_CLIENT (Docente): visualizza esclusivamente le proprie prenotazioni.
 */
@Component({
  selector: 'app-prenotazioni',
  templateUrl: './prenotazioni.component.html',
  styleUrls: ['./prenotazioni.component.css']
})
export class PrenotazioniComponent implements OnInit {
  prenotazioni: PrenotazioniAule[] | undefined;

  constructor(private prenotazioniService: PrenotazioniService,
    private router: Router){}

  ngOnInit(): void {
    const role = sessionStorage.getItem('role');
    const user = sessionStorage.getItem('user');

    if (role === 'ROLE_ADMIN' || role === 'ADMIN') {
      // Se è Presidenza (Admin), carica tutte le prenotazioni dell'istituto
      this.getPrenotazioni();
    } else if (role === 'ROLE_CLIENT' || role === 'CLIENT') {
      // Se è un Docente, carica solo le prenotazioni associate al suo username
      if (user) {
        this.getPrenotazioniUtente(user);
      } else {
        console.error('Username non trovato in sessionStorage!');
      }
    } else {
      console.warn('Ruolo non riconosciuto o sessione scaduta:', role);
    }
  }

  private getPrenotazioniUtente(user: string){
    this.prenotazioniService.getReservationsPerUser(user).subscribe(data => {
      this.prenotazioni = data;
    });
  }  

  private getPrenotazioni(){
    this.prenotazioniService.getReservationsList().subscribe(data => {
      this.prenotazioni = data;
    });
  }   

  formatDatePrenotazione(dataIn: Date){
    return formatDate(dataIn,'dd/MM/yyyy','en-US');
  }

  updatePrenotazione(id: number){
    this.router.navigate(['update-prenotazione', id]);
  }

  deletePrenotazione(id: number){
    this.prenotazioniService.deleteReservation(id).subscribe( data => {
      console.log(data);
      this.getPrenotazioni();
    })
  }  

  prenotazioneDetails(id: number){
    this.router.navigate(['prenotazione-details', id]);
  }

}