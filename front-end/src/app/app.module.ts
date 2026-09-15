import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http'
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { UsersComponent } from './components/users/users.component';
import { FormsModule} from '@angular/forms';
import { UpdateUserComponent } from './components/update-user/update-user.component';
import { UserDetailsComponent } from './components/user-details/user-details.component';
import { CreateUserComponent } from './components/create-user/create-user.component';
import { SigninComponent } from './components/signin/signin.component';
import { HomeComponent } from './components/home/home.component';
import { SignupComponent } from './components/signup/signup.component';
import { HttpInterceptorInterceptor } from './http-interceptor.interceptor';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { PrenotazioniComponent } from './components/prenotazioni/prenotazioni.component';
import { CreatePrenotazioniComponent } from './components/create-prenotazioni/create-prenotazioni.component';
import { PrenotazioniDetailsComponent } from './components/prenotazioni-details/prenotazioni-details.component';
import { UpdatePrenotazioniComponent } from './components/update-prenotazioni/update-prenotazioni.component';
import { DateFormatPipe } from './pipes/date-format.pipe';

@NgModule({
  declarations: [
    AppComponent,
    UsersComponent,
    UpdateUserComponent,
    UserDetailsComponent,
    CreateUserComponent,
    SigninComponent,
    HomeComponent,
    SignupComponent,
    PrenotazioniComponent,
    CreatePrenotazioniComponent,
    PrenotazioniDetailsComponent,
    UpdatePrenotazioniComponent,
    DateFormatPipe
  ],
  imports: [
    BrowserModule,
    HttpClientModule,    
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpInterceptorInterceptor,
      multi: true
    },
    {
      provide: LocationStrategy, 
      useClass: HashLocationStrategy
    }],
  bootstrap: [AppComponent]
})
export class AppModule { }
