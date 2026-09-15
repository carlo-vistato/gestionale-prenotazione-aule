package com.backend.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.backend.entities.PrenotazioniAule;

@Repository
public interface PrenotazioniAuleRepository extends JpaRepository<PrenotazioniAule, Integer> {

    @Query("SELECT p FROM PrenotazioniAule p WHERE p.utente_richiedente = :username")
    List<PrenotazioniAule> findByUtente_richiedente(@Param("username") String username);

}