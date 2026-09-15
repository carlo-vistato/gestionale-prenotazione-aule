package com.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.entities.Ruoli;

@Repository
public interface RuoliRepository extends JpaRepository<Ruoli, Integer>{

}
