// JwtTokenMalformedException.java
package com.backend.exception;

import org.springframework.security.core.AuthenticationException;

/**
 * Eccezione quando il token  risulta scaduto, alterato o non valido.
 */
public class JwtTokenMalformedException extends AuthenticationException {

	private static final long serialVersionUID = 1L;

	public JwtTokenMalformedException(String msg) {
		super(msg);
	}
}