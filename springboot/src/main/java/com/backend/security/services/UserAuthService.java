package com.backend.security.services;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


import com.backend.payload.Request;
import com.backend.entities.Utenti;
import com.backend.enums.Roles;
import com.backend.repository.UtentiRepository;

@Service
public class UserAuthService implements UserDetailsService {

	@Autowired
	private PasswordEncoder passwordEncoder;

	@Autowired
	private UtentiRepository userRepository;

	@Override
	@Transactional
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		Utenti user = userRepository.findByUsername(username).get();

        List<GrantedAuthority> authorities = new ArrayList<GrantedAuthority>();
    	if (user.getRuolo().getDescrizione().equalsIgnoreCase("user-docente")) {
    		authorities.add(new SimpleGrantedAuthority(Roles.ROLE_CLIENT.name()));
    	} else if (user.getRuolo().getDescrizione().equalsIgnoreCase("admin-presidenza")) {	
    		authorities.add(new SimpleGrantedAuthority(Roles.ROLE_ADMIN.name()));
    	} else if (user.getRuolo().getDescrizione().equalsIgnoreCase("approvatore-segreteria")) {	
    		authorities.add(new SimpleGrantedAuthority(Roles.ROLE_EDITOR.name()));
    	}
    	
		return new org.springframework.security.core.userdetails.User(username, user.getPassword(), authorities);
	}

	public void saveUser(Request request) {
		if (userRepository.findByUsername(request.getUsername()).isPresent()) {
			throw new RuntimeException("User already exists");
		}

		Utenti user = new Utenti();
		if(request.getRole()!=null) {
			System.out.println("THIS IS ROLE "+request.getRole());
			if(request.getRole().equalsIgnoreCase(Roles.ROLE_CLIENT.name()))
				user.setRuolo_id(2);
			else if(request.getRole().equalsIgnoreCase(Roles.ROLE_ADMIN.name()))
				user.setRuolo_id(1);
			else if(request.getRole().equalsIgnoreCase(Roles.ROLE_EDITOR.name()))
				user.setRuolo_id(3);
		} else {
			user.setRuolo_id(2);
		}
		user.setUsername(request.getUsername());
		user.setPassword(passwordEncoder.encode(request.getPassword()));
		user.setEmail(request.getEmail());
		user.setTelefono(request.getTelefono());
		user.setNome(request.getNome());
		user.setCognome(request.getCognome());

//		user.setUserRoles(request.getRoles().stream().map(r -> {
//			UserRole ur = new UserRole();
//			ur.setRole(r);
//			return ur;
//		}).collect(Collectors.toSet()));

		userRepository.save(user);
	}

}
