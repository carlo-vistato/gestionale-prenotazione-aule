package com.backend.entities;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;


@Entity
@Table(name = "utenti")
public class Utenti {
	
	@Id
	@Column(name = "username")
	private String username; 

	@Column(name = "password")
	private String password; 

	@Column(name = "email")
	private String email; 

	@Column(name = "telefono")
	private String telefono; 

	@Column(name = "nome")
	private String nome; 

	@Column(name = "cognome")
	private String cognome; 
	
	public Utenti() {
		super();
		// TODO Auto-generated constructor stub
	}

	public Utenti(String username, String password, String email, String telefono, String nome, String cognome,
			int ruolo_id, Ruoli ruolo) {
		super();
		this.username = username;
		this.password = password;
		this.email = email;
		this.telefono = telefono;
		this.nome = nome;
		this.cognome = cognome;
		this.ruolo_id = ruolo_id;
		this.ruolo = ruolo;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}	

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getTelefono() {
		return telefono;
	}

	public void setTelefono(String telefono) {
		this.telefono = telefono;
	}

	public String getNome() {
		return nome;
	}

	public void setNome(String nome) {
		this.nome = nome;
	}

	public String getCognome() {
		return cognome;
	}

	public void setCognome(String cognome) {
		this.cognome = cognome;
	}



	@Column(name = "ruolo_id")
	private int ruolo_id;
	public int getRuolo_id() {
		return ruolo_id;
	}

	public void setRuolo_id(int ruolo_id) {
		this.ruolo_id = ruolo_id;
	}
	
	@ManyToOne
	@JoinColumn(name="ruolo_id", referencedColumnName = "id", updatable = false, insertable = false)
	private Ruoli ruolo;
	public Ruoli getRuolo() {
		return ruolo;
	}

	public void setRuolo(Ruoli ruolo) {
		this.ruolo = ruolo;
	}	
}
