import { Component , OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './services/auth.service';
import { UtentiService } from './services/utenti.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'front-end';
  showAdminBoard = false;
  showUserBoard = false;

	isSignedin = false;

	signedinUser: string = '';

	greeting: any[] = [];

	constructor(private route: ActivatedRoute, 
              private router: Router, 
              private http: HttpClient, 
              private authService: AuthService, 
              private userService: UtentiService) {}

  ngOnInit() {
    this.isSignedin = this.authService.isUserSignedin();
    this.signedinUser = this.authService.getSignedinUser();

    if(!this.authService.isUserSignedin()) {
      this.router.navigateByUrl('signin');
    }

    if(this.isSignedin) {
//			this.greetingService.getByUserRole().subscribe((result: string) => this.greeting.push(result), () => console.log('/user - You are not authorize'));
//        this.userService.getByAdminRole().subscribe((result: string) => this.greeting.push(result), () => console.log('/admin - You are not authorized'));
        if (sessionStorage.getItem('role')=="ROLE_ADMIN")
          this.showAdminBoard = true;
        else if (sessionStorage.getItem('role')=="ROLE_CLIENT")
          this.showUserBoard = true;
        console.log(this.showAdminBoard);
        console.log(sessionStorage.getItem('role'));
//			this.greetingService.getByUserOrAdminRole().subscribe((result: string) => this.greeting.push(result), () => console.log('/userOrAdmin - You are not authorized'));
//			this.greetingService.getByAnonymousRole().subscribe((result: string) => this.greeting.push(result), () => console.log('/anonymous - You are not authorized'));
    }
  }

  doSignout() {
    this.authService.signout();
  }

}
