import { Component, OnInit } from '@angular/core';
import { PrenotazioniAule } from '../../models/prenotazioni-aule';
import { PrenotazioniService } from '../../services/prenotazioni.service';
import { AuthService } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Aule } from 'src/app/models/aule';

/**
 * Componente per la modifica e l'approvazione/rifiuto di una prenotazione esistente.
 * Consente alla Presidenza (ROLE_ADMIN) di aggiornare lo stato di approvazione
 * mantenendo invariato il docente richiedente originale.
 */
@Component({
  selector: 'app-update-prenotazioni',
  templateUrl: './update-prenotazioni.component.html',
  styleUrls: ['./update-prenotazioni.component.css']
})
export class UpdatePrenotazioniComponent implements OnInit {

  username: string = '';
  showAdminBoard = false;
  id!: number;
  prenotazione: PrenotazioniAule = new PrenotazioniAule();
  aula: Aule = new Aule();

  constructor(
    private prenotazioniService: PrenotazioniService, 
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.username = this.authService.getSignedinUser();
    
    if (sessionStorage.getItem('role') === "ROLE_ADMIN") {
      this.showAdminBoard = true; 
    }   
    
    this.id = this.route.snapshot.params['id'];
    this.prenotazioniService.getReservationsById(this.id).subscribe(
      data => {
        this.prenotazione = data;
      }, 
      error => console.log(error)
    );
  }

 
  updatePrenotazione() {
    // Preserva lo username del docente richiedente originale
    if (!this.prenotazione.utente_richiedente) {
      this.prenotazione.utente_richiedente = this.username;
    }

    // Conversione esplicita in numeri per allinearsi ai tipi int dell'entità JPA
    this.prenotazione.approvato_presidenza = Number(this.prenotazione.approvato_presidenza);
    this.prenotazione.approvato_segreteria = Number(this.prenotazione.approvato_segreteria || 1);
    this.prenotazione.ora_scolastica = Number(this.prenotazione.ora_scolastica);
    this.prenotazione.id_aula = Number(this.prenotazione.id_aula);
    this.prenotazione.num_partecipanti = Number(this.prenotazione.num_partecipanti);

    this.prenotazioniService.updateReservation(this.id, this.prenotazione).subscribe(
      data => {
        console.log('Prenotazione aggiornata con successo:', data);
        this.goToPrenotazioniList();
      },
      error => console.log('Errore aggiornamento:', error)
    );
  }

  goToPrenotazioniList() {
    this.router.navigate(['/prenotazioni']);
  }
  
  onSubmit() {
    console.log('Dati inviati dal form:', this.prenotazione);
    this.updatePrenotazione();
  }

}