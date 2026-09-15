// InvalidUserCredentialsException.java
package com.backend.exception;

/**
 * Eccezione in caso di username o password errati durante il login.
 */
public class InvalidUserCredentialsException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	public InvalidUserCredentialsException(String msg) {
		super(msg);
	}

}