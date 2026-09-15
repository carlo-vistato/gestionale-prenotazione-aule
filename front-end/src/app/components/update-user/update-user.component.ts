import { Component , OnInit } from '@angular/core';
import { UtentiService } from '../../services/utenti.service';
import { Utenti } from '../../models/utenti';
import { ActivatedRoute, Router } from '@angular/router';
import { Ruoli } from 'src/app/models/ruoli';

/**
 * Aggiornamento dei dati anagrafici e credenziali di un utente esistente.
 */
@Component({
  selector: 'app-update-user',
  templateUrl: './update-user.component.html',
  styleUrls: ['./update-user.component.css']
})
export class UpdateUserComponent implements OnInit {

  username: string='';
  user: Utenti = new Utenti();
  ruolo: Ruoli = new Ruoli();

  constructor(private userService: UtentiService,
    private route: ActivatedRoute,
    private router: Router) { }

  ngOnInit(): void {
    this.username = this.route.snapshot.params['username'];
    this.user.ruolo=this.ruolo;

    this.userService.getUtentiById(this.username).subscribe(data => {
      this.user = data;
    }, error => console.log(error));
  }

  onSubmit(){
    this.userService.updateUtenti(this.username, this.user).subscribe( data =>{
      this.goToUserList();
    }
    , error => console.log(error));
  }

  goToUserList(){
    this.router.navigate(['/users']);
  }

}