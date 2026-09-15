package com.backend.controller;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
//import org.springframework.security.access.prepost.PreAuthorize;
//import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.backend.repository.UtentiRepository;
import com.backend.enums.Roles;
import com.backend.exception.ResourceNotFoundException;
import com.backend.entities.Utenti;
/**
 * Controller REST per le operazioni CRUD sull'anagrafica utenti del sistema.
 */

//@CrossOrigin(origins = "*", allowedHeaders = "*")
@RestController
@CrossOrigin(value = "http://localhost:4200", allowCredentials = "true")
@RequestMapping("/api/v1/")
public class UtentiController {

	@Autowired
	private UtentiRepository utentiRepository;
	
	@Autowired
	private PasswordEncoder passwordEncoder;	


	// get all utenti
	@PreAuthorize("hasRole('EDITOR') or hasRole('ADMIN')")
	@GetMapping("/utenti")
	public List<Utenti> getAllUtenti(){
		List<Utenti> listaUtenti = utentiRepository.findAll();
		return listaUtenti;
	}	
	
	// get Utente by username rest api
	@PreAuthorize("hasRole('CLIENT') or hasRole('ADMIN')")
	@GetMapping("/utenti/{username}")
	public ResponseEntity<Utenti> getUtentiByKey(@PathVariable String username) {
		Utenti utente = utentiRepository.findById(username).orElseThrow(() -> new RuntimeException("Utenti not exist with username :" + username ));
		return ResponseEntity.ok(utente);
	}

	// create utente rest api
	@PreAuthorize("hasRole('EDITOR') or hasRole('ADMIN')")
	@PostMapping("/utenti")
	public Utenti createUtenti(@RequestBody Utenti utente) {
//		System.out.println("utente.getRole() "+utente.getRuolo().getDescrizione());
		if (utente.getRuolo_id()<1 || utente.getRuolo_id()>3)
			throw new RuntimeException("User's Role must be only 1:admin-presidenza 2:user-docente 3:approvatore-segreteria ");
		utente.setPassword(passwordEncoder.encode(utente.getPassword()));
		return utentiRepository.save(utente);
	}	
	
	@PreAuthorize("hasRole('CLIENT') or hasRole('ADMIN')")
	@PutMapping("/utenti")
	public ResponseEntity<Utenti> updateUtenti(@RequestBody Utenti utente) {
		if (!utente.getRuolo().getDescrizione().equalsIgnoreCase("user-docente") && 
			!utente.getRuolo().getDescrizione().equalsIgnoreCase("approvatore-segreteria") &&
			!utente.getRuolo().getDescrizione().equalsIgnoreCase("admin-presidenza"))
			throw new ResourceNotFoundException("User's Role must be only: user-docente "
					+ "or approvatore-segreteria or admin-presidenza");
		
		Utenti user = utentiRepository.findById(utente.getUsername())
				.orElseThrow(() -> new ResourceNotFoundException("Utente not exist with username :" 
						+ utente.getUsername()));

		user.setCognome(utente.getCognome());
		user.setNome(utente.getNome());
		user.setPassword(passwordEncoder.encode(utente.getPassword()));
		
		user.setEmail(utente.getEmail());
		user.setTelefono(utente.getTelefono());
		
		Utenti updatedUtente = utentiRepository.save(user);
		return ResponseEntity.ok(updatedUtente);
	}

	// delete utenti rest api
	@PreAuthorize("hasRole('ADMIN')")
	@DeleteMapping("/utenti/{username}")
	public ResponseEntity<Map<String, Boolean>> deleteUtenti(@PathVariable String username){
		Utenti utente = utentiRepository.findById(username)
				.orElseThrow(() -> new ResourceNotFoundException("utente not exist with username :" + username));
		
		utentiRepository.delete(utente);
		Map<String, Boolean> response = new HashMap<>();
		response.put("deleted", Boolean.TRUE);
		return ResponseEntity.ok(response);
	}	
}
