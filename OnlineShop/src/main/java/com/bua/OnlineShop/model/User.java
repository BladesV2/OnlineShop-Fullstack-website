package com.bua.OnlineShop.model;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "users")
@Getter
@Setter
public class User {



        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private int id;

        @Column(name = "first_name")
        private String firstName;

        @Column(name = "last_name")
        private String lastName;

        @Column(name = "email", unique = true)
        private String email;

        @Column(name = "password")
        private String password;

        @Column(name = "role")
        private String role = "CUSTOMER";
    }




