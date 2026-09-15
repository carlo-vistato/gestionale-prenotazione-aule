import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Request } from '../../models/request';
import { catchError } from 'rxjs/operators';


@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {

	constructor(private authService: AuthService) { }

	username: string = '';
	password: string = '';
	email: string = '';
	telefono: string = '';
	nome: string = '';
	cognome: string = '';

	user_roles: any = [
		{name:'User', value:'ROLE_CLIENT', selected: false},
//		{name:'User', value:'ROLE_USER', selected: false},
//		{name:'Admin', value:'ROLE_ADMIN', selected: false},
//		{name:'Anonymous', value:'ROLE_ANONYMOUS', selected: false},
	]

	selectedRoles: string = '';

	error: string = '';
	success: string = '';

//	list1 = ['Elemento 1', 'Elemento 2', 'Elemento 3'];
//	list2 = ['Elemento 4', 'Elemento 5'];

	ngOnInit(): void {
	}

	onChangeCategory(event: any, role: any) {
		this.selectedRoles=role.value;
	}

	doSignup() {
		if(this.username !== '' && this.username !== null && this.password !== '' && this.password !== null 
			&& this.selectedRoles.length > 0 && this.email !== '' && this.email !== null) {
			const request: Request = { username: this.username, password: this.password, roles: this.selectedRoles, 
				email: this.email, telefono: this.telefono, nome: this.nome, cognome: this.cognome
			};

			this.authService.signup(request).subscribe((result)=> {
				//console.log(result);
				//this.success = 'Signup successful';
				this.success = result;
			}, (err) => {
				//console.log(err);
				this.error = 'Something went wrong during signup';
			});
		} else {
			this.error = 'All fields are mandatory';
		}
	}
/*
	moveToSecondList(item: string) {
		this.list1 = this.list1.filter(i => i !== item);
		this.list2.push(item);
	  }
	
	moveToFirstList(item: string) {
		this.list2 = this.list2.filter(i => i !== item);
		this.list1.push(item);
	}
*/
}