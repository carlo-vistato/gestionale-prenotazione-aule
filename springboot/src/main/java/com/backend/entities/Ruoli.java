package com.backend.entities;

import java.util.List;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.OneToMany;
import javax.persistence.Table;

import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "ruoli")
public class Ruoli {

	@Id
	@Column(name = "id")
	private int id; 
	
	@Column(name = "descrizione")
	private String descrizione; 

	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public String getDescrizione() {
		return descrizione;
	}
	public void setDescrizione(String descrizione) {
		this.descrizione = descrizione;
	}	
	
	public Ruoli(int id, String descrizione, List<Utenti> utenti) {
		super();
		this.id = id;
		this.descrizione = descrizione;
		this.utenti = utenti;
	}
	
	public Ruoli() {
		super();
		// TODO Auto-generated constructor stub
	}

	@OneToMany(mappedBy = "ruolo")
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private List<Utenti> utenti;
	
	public List<Utenti> getUtenti() {
		return utenti;
	}
	public void setUtenti(List<Utenti> utenti) {
		this.utenti = utenti;
	}
		
}
