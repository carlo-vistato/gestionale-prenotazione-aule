-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Versione del server: 10.4.32-MariaDB
-- Versione PHP: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `prenotazioni`
--

-- --------------------------------------------------------

--
-- Struttura della tabella `approvazione`
--

CREATE TABLE `approvazione` (
  `ID` int(11) NOT NULL,
  `stato` varchar(50) NOT NULL DEFAULT '' COMMENT 'In Attesa, Approvato, Rifiutato'
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dump dei dati per la tabella `approvazione`
--

INSERT INTO `approvazione` (`ID`, `stato`) VALUES
(1, 'Attesa'),
(2, 'Approvato'),
(3, 'Rifiutato');

-- --------------------------------------------------------

--
-- Struttura della tabella `aule`
--

CREATE TABLE `aule` (
  `Id` int(11) NOT NULL,
  `nome` varchar(100) NOT NULL COMMENT 'Aula Magna, Aula Pesiri, Aula Muto, Lab ...',
  `capienza` int(11) NOT NULL DEFAULT 0,
  `num_pc` int(11) DEFAULT 0,
  `descrizione` varchar(100) DEFAULT NULL,
  `dislocazione` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dump dei dati per la tabella `aule`
--

INSERT INTO `aule` (`Id`, `nome`, `capienza`, `num_pc`, `descrizione`, `dislocazione`) VALUES
(1, 'Aula Magna', 500, 0, 'Aula munita di spalti, palco e LIM', 'piano terra'),
(2, 'Aula Conferenze', 100, 5, 'aula con Lim e computer', 'primo livello'),
(3, 'Aula conferenze numero ridotto', 50, 1, 'aula con minore capienza per incontri ridotti', 'primo livello');

-- --------------------------------------------------------

--
-- Struttura della tabella `prenotazioniaule`
--

CREATE TABLE `prenotazioniaule` (
  `ID` int(11) NOT NULL,
  `data` date NOT NULL,
  `ora_scolastica` int(11) NOT NULL DEFAULT 0,
  `id_aula` int(11) NOT NULL DEFAULT 0,
  `descr_evento` varchar(256) NOT NULL,
  `classi_partecipanti` varchar(256) NOT NULL,
  `utente_richiedente` varchar(100) NOT NULL,
  `num_partecipanti` int(11) NOT NULL DEFAULT 0,
  `approvato_presidenza` int(11) NOT NULL DEFAULT 0,
  `approvato_segreteria` int(11) NOT NULL DEFAULT 0,
  `aula_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dump dei dati per la tabella `prenotazioniaule`
--

INSERT INTO `prenotazioniaule` (`ID`, `data`, `ora_scolastica`, `id_aula`, `descr_evento`, `classi_partecipanti`, `utente_richiedente`, `num_partecipanti`, `approvato_presidenza`, `approvato_segreteria`, `aula_id`) VALUES
(12, '2025-01-10', 1, 3, 'incontro sulla legalità', '2', 'mario.giordano', 30, 2, 1, NULL),
(14, '2026-10-10', 16, 3, 'Approfondimento Java', '2', 'matteo.dematteis', 25, 2, 1, NULL),
(15, '2026-10-28', 11, 1, 'Nozioni OOP', '3', 'matteo.dematteis', 30, 2, 1, NULL),
(16, '2026-12-09', 11, 1, 'Presentazione del Progetto PCTO / Alternanza Scuola-Lavoro', '1', 'matteo.dematteis', 15, 2, 1, NULL),
(17, '2026-03-20', 12, 3, 'Utilizzo del laboratorio informatico', '1', 'luca.verdi', 20, 2, 1, NULL),
(18, '2026-08-20', 12, 3, 'Ripasso Analisi 2', '1', 'luca.verdi', 10, 1, 1, NULL),
(19, '2026-09-19', 9, 1, 'Cambiamenti climatici', '2', 'luca.verdi', 25, 1, 1, NULL);

-- --------------------------------------------------------

--
-- Struttura della tabella `ruoli`
--

CREATE TABLE `ruoli` (
  `id` int(11) NOT NULL,
  `descrizione` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dump dei dati per la tabella `ruoli