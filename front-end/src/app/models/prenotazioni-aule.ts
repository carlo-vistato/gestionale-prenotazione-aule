import { Aule } from '../models/aule';
import { Approvazione } from '../models/approvazione';

export class PrenotazioniAule {
    id!: number;
    data!: Date;
    ora_scolastica!: number;
    id_aula!: number;
    descr_evento!: string;
    classi_partecipanti!: string;
    utente_richiedente!: string;
    num_partecipanti!: number; // <- Cambiato da string a number per allinearsi all'int del DB
    approvato_presidenza!: number;
    approvato_segreteria!: number;
    aula?: Aule;
    approva_preside?: Approvazione;
    approva_segreteria?: Approvazione;    
}