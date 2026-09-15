package com.backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.entities.Utenti;

@Repository
public interface UtentiRepository extends JpaRepository<Utenti, String>{
	  Optional<Utenti> findByUsername(String username);

}
