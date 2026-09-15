import { Component , OnInit } from '@angular/core';
import { UtentiService } from '../../services/utenti.service';
import { Utenti } from '../../models/utenti';
import { Router } from '@angular/router';
import { Ruoli } from 'src/app/models/ruoli';

/**
 *Creazione di un nuovo utente da pannello amministrazione.
 */
@Component({
  selector: 'app-create-user',
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.css']
})
export class CreateUserComponent implements OnInit {

  username: string='';
  user: Utenti = new Utenti();
  ruolo: Ruoli = new Ruoli();

  constructor(private userService: UtentiService,
    private router: Router) { }

  ngOnInit(): void {
  }

  saveUser(){
    this.userService.createUser(this.user).subscribe( data =>{
      console.log(data);
      this.goToUserList();
    },
    error => console.log(error));
  }

  goToUserList(){
    this.router.navigate(['/users']);
  }
  
  onSubmit(){
    console.log(this.user);
    this.saveUser();
  }

}