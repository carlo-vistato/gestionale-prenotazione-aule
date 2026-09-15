import { Ruoli } from '../models/ruoli';
export class Utenti {
	username!: string;
	password!: string;
	email?: string;
	telefono?: string;
	nome?: string;
	cognome?: string;
	ruolo_id?: number;    
	ruolo!:Ruoli;
}
