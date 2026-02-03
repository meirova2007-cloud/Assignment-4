package com.example.demo;
public abstract class Person {
    protected int id;
    protected String fullName;
    public Person(int id, String fullName) {
        this.id = id;
        this.fullName = fullName;
    }
    public int getId() {
        return id;
    }
    public String getFullName() {
        return fullName;
    }
    public abstract String getRole();
}
