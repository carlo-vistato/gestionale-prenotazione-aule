package com.backend.controller;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.backend.entities.*;
import com.backend.repository.*;

/**
 * Controller REST per la gestione del ciclo di vita delle prenotazioni delle aule scolastiche.
 * Permette ai docenti (ROLE_CLIENT) di creare e consultare le proprie richieste,
 * e alla presidenza (ROLE_ADMIN) di visualizzare tutte le prenotazioni, approvarle/rifiutarle o eliminarle.
 */

//@CrossOrigin(origins = "*", allowedHeaders = "*")
@RestController
@CrossOrigin(value = "http://localhost:4200", allowCredentials = "true")
@RequestMapping("/api/v1/")
public class PrenotazioniAuleController {

	@Autowired
	private PrenotazioniAuleRepository prenotazioniAuleRepository;

	@PreAuthorize("hasRole('ADMIN')")
	@GetMapping("/reservations")
	public List<PrenotazioniAule> getAllReservations(){
		return prenotazioniAuleRepository.findAll();
	}	
	
	@GetMapping("/user_reservations/{username}")
	public ResponseEntity<List<PrenotazioniAule>> getReservationsByUser(@PathVariable String username) {
	    List<PrenotazioniAule> prenotazioni = prenotazioniAuleRepository.findByUtente_richiedente(username);
	    return ResponseEntity.ok(prenotazioni);
	}
	
//	@PreAuthorize("hasRole('ADMIN')")
	@PreAuthorize("hasRole('CLIENT') or hasRole('ADMIN')")
	@PostMapping("/reservations")
	public PrenotazioniAule createPrenotazioniAule(@RequestBody PrenotazioniAule user) {
		return prenotazioniAuleRepository.save(user);
	}

//	@PreAuthorize("hasRole('ADMIN')")
	@PreAuthorize("hasRole('CLIENT') or hasRole('ADMIN')")
	@GetMapping("/reservation/{id}")
	public ResponseEntity<PrenotazioniAule> getPrenotazioniAuleByKey(@PathVariable Integer id) {
		PrenotazioniAule user = prenotazioniAuleRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("reservation not exist with id :" + id));
		return ResponseEntity.ok(user);
	}

	@PreAuthorize("hasRole('ADMIN')")
	@PutMapping("/reservation/{id}")
	public ResponseEntity<PrenotazioniAule> updatePrenotazioniAule(@PathVariable Integer id, @RequestBody PrenotazioniAule reservationDetails){
	    PrenotazioniAule prenotazione = prenotazioniAuleRepository.findById(id)
	            .orElseThrow(() -> new RuntimeException("reservation not exist with id :" + id));
	    
	    // CAMPI DI APPROVAZIONE **per cambiare lo stato**
	    prenotazione.setApprovato_presidenza(reservationDetails.getApprovato_presidenza());
		
	    // CAMPI DATI PRENOTAZIONE
	    prenotazione.setDescr_evento(reservationDetails.getDescr_evento());
	    prenotazione.setNum_partecipanti(reservationDetails.getNum_partecipanti());
	    prenotazione.setClassi_partecipanti(reservationDetails.getClassi_partecipanti());
	    prenotazione.setUtente_richiedente(reservationDetails.getUtente_richiedente());
	    prenotazione.setId_aula(reservationDetails.getId_aula());
	    
	    // Se l'aula è stata specificata/modificata, aggiorna la relazione e salva la prenotazione
	    if (reservationDetails.getAula() != null) {
	        prenotazione.setAula(reservationDetails.getAula());
	    }
	    
	    PrenotazioniAule updatedReservation = prenotazioniAuleRepository.save(prenotazione);
	    return ResponseEntity.ok(updatedReservation);
	}
	
	// delete reservation REST API
	@PreAuthorize("hasRole('ADMIN')")
	@DeleteMapping("/reservation/{id}")
	public ResponseEntity<Map<String, Boolean>> deletePrenotazioniAule(@PathVariable Integer id){
		PrenotazioniAule reservation = prenotazioniAuleRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("reservation not exist with id :" + id));
		
		prenotazioniAuleRepository.delete(reservation);
		Map<String, Boolean> response = new HashMap<>();
		response.put("deleted", Boolean.TRUE);
		return ResponseEntity.ok(response);
	}	

}
