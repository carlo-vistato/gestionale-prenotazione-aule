// DisabledUserException.java
package com.backend.exception;

/**
 * Eccezione sollevata quando un utente disabilitato tenta di effettuare l'accesso.
 */
public class DisabledUserException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	public DisabledUserException(String msg) {
		super(msg);
	}

}