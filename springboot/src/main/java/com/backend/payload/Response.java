package com.backend.payload;

/**
 * DTO restituito al client dopo l'autenticazione.
 */
public class Response {

	private String token;
	private String roles;

	public String getToken() {
		return token;
	}

	public String getRoles() {
		return roles;
	}

	public void setRoles(String roles) {
		this.roles = roles;
	}

	public void setToken(String token) {
		this.token = token;
	}
}