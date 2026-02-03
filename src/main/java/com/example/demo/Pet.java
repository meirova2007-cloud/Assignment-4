package com.example.demo;
public class Pet {
    private int id;
    private String name;
    private String species;
    private int age;
    private boolean adopted;
    private String description;
    public Pet() {}
    public Pet(int id, String name, String species, int age, boolean adopted, String description) {}
    public Pet(int id, String name, String species, int age, String description, boolean adopted) {
        this.id = id;
        this.name = name;
        this.species = species;
        this.age = age;
        this.description = description;
        this.adopted = adopted;
    }
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getSpecies() { return species; }
    public void setSpecies(String species) { this.species = species; }
    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public boolean isAdopted() { return adopted; }
    public void setAdopted(boolean adopted) { this.adopted = adopted; }
    public void displayInfo() {
        System.out.println("ID: " + id + " | Name: " + name + " | Species: " + species +
                " | Age: " + age + " | Description: " + description + " | Adopted: " + (adopted ? "Yes" : "No"));
    }
}
