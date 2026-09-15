package com.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.backend.entities.Approvazione;

@Repository
public interface ApprovazioneRepository extends JpaRepository<Approvazione, Integer>{

}
