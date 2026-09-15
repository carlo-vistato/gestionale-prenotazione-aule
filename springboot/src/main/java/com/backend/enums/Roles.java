package com.backend.enums;

public enum Roles {
	ROLE_ADMIN("ROLE_ADMIN"), 
	ROLE_CLIENT("ROLE_CLIENT"),
	ROLE_EDITOR("ROLE_EDITOR");

	private String role;
		
	public String getRole() {
		return role;
	}

	Roles(String role) {
		this.role=role;
	}
}