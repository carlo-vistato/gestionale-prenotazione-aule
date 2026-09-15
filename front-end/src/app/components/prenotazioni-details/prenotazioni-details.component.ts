import { Component , OnInit } from '@angular/core';
import { PrenotazioniAule } from '../../models/prenotazioni-aule'
import { PrenotazioniService } from '../../services/prenotazioni.service';
import { AuthService } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Aule } from 'src/app/models/aule';

/**
 visualizzare i dettagli completi di una singola prenotazione.
 */
@Component({
  selector: 'app-prenotazioni-details',
  templateUrl: './prenotazioni-details.component.html',
  styleUrls: ['./prenotazioni-details.component.css']
})
export class PrenotazioniDetailsComponent implements OnInit {

  username: string='';
  id!: number;
  prenotazione: PrenotazioniAule = new PrenotazioniAule();
  aula: Aule = new Aule();

  constructor(private prenotazioniService: PrenotazioniService, 
              private authService: AuthService,
              private route: ActivatedRoute,
              private router: Router) { }

  ngOnInit(): void {
    this.username = this.authService.getSignedinUser();
    this.id = this.route.snapshot.params['id'];
    this.prenotazioniService.getReservationsById(this.id).subscribe(data => {
      this.prenotazione = data;
    }, error => console.log(error));
  }

}