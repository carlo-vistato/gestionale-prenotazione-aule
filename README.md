# Sistema Gestionale Prenotazione Aule Scolastiche

Applicazione **Full-Stack** per la gestione delle prenotazioni di aule, con controllo degli accessi basato sui ruoli e flusso di approvazione tra **Docenti** e **Presidenza**.

---

## Stack Tecnologico

- **Frontend:** Angular, TypeScript, HTML.
- **Backend:** Java, Spring Boot, Spring Security (REST), Spring Data JPA / Hibernate, JSON Web Token.
- **Database:** MySQL / MariaDB (`prenotazioni`).

---

## Flusso Funzionale e Ruoli

1. **Docente (`ROLE_CLIENT` / `user-docente`):**
   - Effettua il login o la registrazione.
   - Invia una richiesta di prenotazione indicando data, ora scolastica, aula, classi e numero partecipanti.
   - La richiesta viene salvata con stato iniziale **`1` (In Attesa)**.
   - Consulta l'elenco e lo stato delle proprie richieste.
2. **Presidenza (`ROLE_ADMIN` / `admin-presidenza`):**
   - Visualizza tutte le prenotazioni dell'istituto.
   - Approva (**`2` - Approvato**) o rifiuta (**`3` - Rifiutato**) le richieste dei docenti.
   - Gestisce l'anagrafica utenti e può eliminare prenotazioni.
3. **Segreteria (`ROLE_EDITOR` / `approvatore-segreteria`):**
   - Ruolo già modellato nella tabella `ruoli` per futuri sviluppi (secondo livello di approvazione amministrativa).

---

## Principali Endpoint REST

| Area / Risorsa | Base Path | Operazioni e Sicurezza |
| :--- | :--- | :--- |
| **Autenticazione** | `/signin`, `/signup` | Login con rilascio JWT e registrazione nuovo account |
| **Prenotazioni** | `/api/v1/reservations`, `/api/v1/reservation/{id}` | Creazione e consultazione richieste (`CLIENT`/`ADMIN`); approvazione ed eliminazione (`ADMIN`) |
| **Storico Utente** | `/api/v1/user_reservations/{username}` | Elenco delle prenotazioni effettuate da un utente (`Autenticato`) |
| **Anagrafica Utenti** | `/api/v1/utenti` | Gestione profilo personale (`CLIENT`) e amministrazione completa utenti (`ADMIN`) |

---
## Avvio in Locale

1. **DB (MySQL / MariaDB):**
   - Creare un database vuoto chiamato `prenotazioni`.
   - Importare il file `prenotazioni.sql` presente nella root del repository per creare le tabelle.
2. **Backend (Spring Boot):**
   - Aprire `springboot/src/main/resources/application.properties` e impostare username e password del database locale.
   - Avviare il server dalla cartella `springboot/` (tramite IDE o terminale):
     ```bash
     mvn spring-boot:run
     ```
3. **Frontend (Angular):**
   - Spostarsi nella cartella `front-end/`, installare le dipendenze e avviare l'applicazione:
     ```bash
     npm install
     ng serve
     ```
   - Aprire il browser su `http://localhost:4200`.

---
## Credenziali Demo

| Ruolo | Username | Password |
| :--- | :--- | :--- | :--- |
| **Presidenza (`ROLE_ADMIN`)** | `presidenza` | `12345678` |
| **Docente (`ROLE_CLIENT`)** | `luca.verdi` | `12345678` |

*(In alternativa, è possibile registrare un nuovo profilo Docente tramite `/signup`).*

## Struttura del Repository

```text
gestionale-prenotazione-aule/
├── docs/                 # Diagramma relazionale e screenshot dell'interfaccia
├── springboot/           # Backend Spring Boot (Controller, Entities, Security JWT, Repository)
├── front-end/            # Frontend Angular (Components, Services, Models, HttpInterceptor)
├── prenotazioni.sql      # Dump SQL con struttura tabelle e dati iniziali
├── .gitignore
└── README.md