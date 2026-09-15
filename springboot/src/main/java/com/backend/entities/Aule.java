package com.backend.entities;
import java.util.List;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.OneToMany;
import javax.persistence.Table;

import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "aule")
public class Aule {

	@Id
	@Column(name = "id")
	private int id; 
	
	@Column(name = "nome")
	private String nome; 

	@Column(name = "capienza")
	private int capienza; 

	@Column(name = "num_pc")
	private int num_pc; 

	@Column(name = "descrizione")
	private String descrizione; 

	@Column(name = "dislocazione")
	private String dislocazione; 

	@OneToMany(mappedBy = "aula")
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private List<PrenotazioniAule> prenotazioniAule;
	
	public List<PrenotazioniAule> getPrenotazioniAule() {
		return prenotazioniAule;
	}
	public void setPrenotazioniAule(List<PrenotazioniAule> prenotazioniAule) {
		this.prenotazioniAule = prenotazioniAule;
	}	
	
	public Aule(int id, String nome, int capienza, int num_pc, String descrizione, String dislocazione) {
		super();
		this.id = id;
		this.nome = nome;
		this.capienza = capienza;
		this.num_pc = num_pc;
		this.descrizione = descrizione;
		this.dislocazione = dislocazione;
	}

	public Aule() {
		super();
		// TODO Auto-generated constructor stub
	}

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public String getNome() {
		return nome;
	}

	public void setNome(String nome) {
		this.nome = nome;
	}

	public int getCapienza() {
		return capienza;
	}

	public void setCapienza(int capienza) {
		this.capienza = capienza;
	}

	public int getNum_pc() {
		return num_pc;
	}

	public void setNum_pc(int num_pc) {
		this.num_pc = num_pc;
	}

	public String getDescrizione() {
		return descrizione;
	}

	public void setDescrizione(String descrizione) {
		this.descrizione = descrizione;
	}

	public String getDislocazione() {
		return dislocazione;
	}

	public void setDislocazione(String dislocazione) {
		this.dislocazione = dislocazione;
	}
	
}
