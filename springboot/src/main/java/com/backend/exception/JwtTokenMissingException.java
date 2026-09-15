// JwtTokenMissingException.java
package com.backend.exception;

import org.springframework.security.core.AuthenticationException;

/**
 * Eccezione che va quando una richiesta verso un endpoint protetto è priva di header Bearer.
 */
public class JwtTokenMissingException extends AuthenticationException {

	private static final long serialVersionUID = 1L;

	public JwtTokenMissingException(String msg) {
		super(msg);
	}
}