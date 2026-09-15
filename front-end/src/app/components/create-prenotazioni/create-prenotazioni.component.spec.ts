import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatePrenotazioniComponent } from './create-prenotazioni.component';

describe('CreatePrenotazioniComponent', () => {
  let component: CreatePrenotazioniComponent;
  let fixture: ComponentFixture<CreatePrenotazioniComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreatePrenotazioniComponent]
    });
    fixture = TestBed.createComponent(CreatePrenotazioniComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
