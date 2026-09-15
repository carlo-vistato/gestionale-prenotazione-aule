import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PrenotazioniComponent } from './components/prenotazioni/prenotazioni.component';
import { CreatePrenotazioniComponent } from './components/create-prenotazioni/create-prenotazioni.component';
import { UsersComponent } from './components/users/users.component';
import { UpdateUserComponent } from './components/update-user/update-user.component';
import { UserDetailsComponent } from './components/user-details/user-details.component';
import { CreateUserComponent } from './components/create-user/create-user.component';
import { SigninComponent } from './components/signin/signin.component';
import { SignupComponent } from './components/signup/signup.component';
import { HomeComponent } from './components/home/home.component';
import { PrenotazioniDetailsComponent } from './components/prenotazioni-details/prenotazioni-details.component';
import { UpdatePrenotazioniComponent } from './components/update-prenotazioni/update-prenotazioni.component';

const routes: Routes = [
  {path: 'prenotazione-details/:id', component: PrenotazioniDetailsComponent},
  {path: 'update-prenotazione/:id', component: UpdatePrenotazioniComponent},
  {path: 'crea-prenotazione', component: CreatePrenotazioniComponent},
  {path: 'prenotazioni', component: PrenotazioniComponent},
  {path: 'users', component: UsersComponent},
  {path: 'update-user/:username', component: UpdateUserComponent},
  {path: 'user-details/:username', component: UserDetailsComponent},
  {path: 'create-user', component: CreateUserComponent},
  {path: 'home', component: HomeComponent },
  {path: 'signin', component: SigninComponent },
	{path: 'signup', component: SignupComponent },
  {path: '', redirectTo: 'home', pathMatch: 'full'}  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
