package com.backend.entities;
import java.util.List;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.OneToMany;
import javax.persistence.Table;

import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "approvazione")
public class Approvazione {
	
	@Id
	@Column(name = "ID")
	private int id; 
	
	@Column(name = "stato")
	private String stato;

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public String getStato() {
		return stato;
	}

	public void setStato(String stato) {
		this.stato = stato;
	}

	public Approvazione(int id, String stato) {
		super();
		this.id = id;
		this.stato = stato;
	}

	public Approvazione() {
		super();
		// TODO Auto-generated constructor stub
	} 	
	
}
