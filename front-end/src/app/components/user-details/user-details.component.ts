import { Component , OnInit } from '@angular/core';
import { UtentiService } from '../../services/utenti.service';
import { Utenti } from '../../models/utenti';
import { ActivatedRoute } from '@angular/router';
import { Ruoli } from 'src/app/models/ruoli';

/**
 * Componente di sola lettura per visualizzare i dettagli di un profilo utente.
 */
@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css']
})
export class UserDetailsComponent implements OnInit {

  username: string='';
  user: Utenti = new Utenti();
  ruolo: Ruoli = new Ruoli();

  constructor(private userService: UtentiService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.username = this.route.snapshot.params['username'];
    this.user.ruolo=this.ruolo;
    
    this.userService.getUtentiById(this.username).subscribe(data => {
      this.user = data;
    }, error => console.log(error));    
  }
  
}