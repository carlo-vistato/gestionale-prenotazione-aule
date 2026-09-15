package com.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.backend.entities.Aule;

@Repository
public interface AuleRepository  extends JpaRepository<Aule, Integer>{

}
