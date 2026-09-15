package com.backend.entities;

import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;

@Entity
@Table(name = "prenotazioniaule")
public class PrenotazioniAule {

	@Id
	@Column(name = "ID")
	private int id; 
	
	@Column(name = "data")
	private Date data; 
	
	@Column(name = "ora_scolastica")
	private int ora_scolastica; 
	
	@Column(name = "id_aula")
	private int id_aula;
	
	@Column(name = "descr_evento")
	private String descr_evento; 
	
	@Column(name = "classi_partecipanti")
	private String classi_partecipanti; 
	
	@Column(name = "utente_richiedente")
	private String utente_richiedente;	

	@Column(name = "num_partecipanti")
	private int num_partecipanti;

	@Column(name = "approvato_presidenza")
	private int approvato_presidenza;

	@Column(name = "approvato_segreteria")
	private int approvato_segreteria;

	@ManyToOne
	@JoinColumn(name="aula_id", referencedColumnName = "id", updatable = false, insertable = false)
	private Aule aula;
	public Aule getAula() {
		return aula;
	}
	public void setAula(Aule aula) {
		this.aula = aula;
	}	
	
	public PrenotazioniAule(int id, Date data, int ora_scolastica, int id_aula, String descr_evento,
			String classi_partecipanti, String utente_richiedente, int num_partecipanti, int approvato_presidenza,
			int approvato_segreteria) {
		super();
		this.id = id;
		this.data = data;
		this.ora_scolastica = ora_scolastica;
		this.id_aula = id_aula;
		this.descr_evento = descr_evento;
		this.classi_partecipanti = classi_partecipanti;
		this.utente_richiedente = utente_richiedente;
		this.num_partecipanti = num_partecipanti;
		this.approvato_presidenza = approvato_presidenza;
		this.approvato_segreteria = approvato_segreteria;
	}

	public PrenotazioniAule() {
		super();
		// TODO Auto-generated constructor stub
	}

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public Date getData() {
		return data;
	}

	public void setData(Date data) {
		this.data = data;
	}

	public int getOra_scolastica() {
		return ora_scolastica;
	}

	public void setOra_scolastica(int ora_scolastica) {
		this.ora_scolastica = ora_scolastica;
	}

	public int getId_aula() {
		return id_aula;
	}

	public void setId_aula(int id_aula) {
		this.id_aula = id_aula;
	}

	public String getDescr_evento() {
		return descr_evento;
	}

	public void setDescr_evento(String descr_evento) {
		this.descr_evento = descr_evento;
	}

	public String getClassi_partecipanti() {
		return classi_partecipanti;
	}

	public void setClassi_partecipanti(String classi_partecipanti) {
		this.classi_partecipanti = classi_partecipanti;
	}

	public String getUtente_richiedente() {
		return utente_richiedente;
	}

	public void setUtente_richiedente(String utente_richiedente) {
		this.utente_richiedente = utente_richiedente;
	}

	public int getNum_partecipanti() {
		return num_partecipanti;
	}

	public void setNum_partecipanti(int num_partecipanti) {
		this.num_partecipanti = num_partecipanti;
	}

	public int getApprovato_presidenza() {
		return approvato_presidenza;
	}

	public void setApprovato_presidenza(int approvato_presidenza) {
		this.approvato_presidenza = approvato_presidenza;
	}

	public int getApprovato_segreteria() {
		return approvato_segreteria;
	}

	public void setApprovato_segreteria(int approvato_segreteria) {
		this.approvato_segreteria = approvato_segreteria;
	}
	
	
}
