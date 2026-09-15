import { Component , OnInit } from '@angular/core';
import { PrenotazioniAule } from '../../models/prenotazioni-aule'
import { PrenotazioniService } from '../../services/prenotazioni.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { Aule } from 'src/app/models/aule';

/**
 * Componente dedicato alla creazione di una nuova richiesta di prenotazione aula.
 * Associa automaticamente lo username del docente loggato e imposta gli stati
 * iniziali di approvazione (presidenza e segreteria) su 1 ("In Attesa").
 */
@Component({
  selector: 'app-create-prenotazioni',
  templateUrl: './create-prenotazioni.component.html',
  styleUrls: ['./create-prenotazioni.component.css']
})
export class CreatePrenotazioniComponent implements OnInit {

  username: string='';
  prenotazione: PrenotazioniAule = new PrenotazioniAule();
  aula: Aule = new Aule();

  constructor(private prenotazioniService: PrenotazioniService, 
              private authService: AuthService,
              private router: Router) { }

  ngOnInit(): void {
    this.username = this.authService.getSignedinUser();
  }

  /**
   * Salva la prenotazione sul database impostando richiedente e stato iniziale "Attesa" (1).
   */
  savePrenotazione(){
    this.prenotazione.utente_richiedente=this.username;
    this.prenotazione.approvato_presidenza=1;
    this.prenotazione.approvato_segreteria=1;
    this.prenotazioniService.createReservation(this.prenotazione).subscribe( data =>{
      console.log(data);
      this.goToPrenotazioniList();
    },
    error => console.log(error));
  }

  goToPrenotazioniList(){
    this.router.navigate(['/prenotazioni']);
  }
  
  onSubmit(){
    console.log(this.prenotazione);
    this.savePrenotazione();
  }

}