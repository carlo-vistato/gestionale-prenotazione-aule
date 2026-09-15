import { Component, OnInit } from '@angular/core';
import { Utenti } from '../../models/utenti'
import { UtentiService } from '../../services/utenti.service';
import { Router } from '@angular/router';

/**
 * Componente per la visualizzazione dell'elenco utenti registrati nel sistema.
 */
@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  users: Utenti[] | undefined;

  constructor(private userService: UtentiService,
    private router: Router){}

  ngOnInit(): void {
    this.getUsers();
  }

  private getUsers(){
    this.userService.getUsersList().subscribe(data => {
      this.users = data;
    });
  }   

  updateUser(username: string){
    this.router.navigate(['update-user', username]);
  }

  deleteUser(username: string){
    this.userService.deleteUtenti(username).subscribe( data => {
      console.log(data);
      this.getUsers();
    })
  }  

  userDetails(username: string){
    this.router.navigate(['user-details', username]);
  }

}